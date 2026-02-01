import { Link, useNavigate } from "react-router-dom";
import { useContext, useState, useEffect, useRef } from "react";
import { CartContext } from "../context/CartContext";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { auth } from "../config/firebase";

function Navbar() {
  const { cart } = useContext(CartContext);
  const [user, setUser] = useState(null);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const navigate = useNavigate();
  const profileRef = useRef(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });

    return () => unsubscribe();
  }, []);

  // Close profile menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (showProfileMenu && profileRef.current && !profileRef.current.contains(event.target)) {
        setShowProfileMenu(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [showProfileMenu]);

  const handleLogout = async () => {
    try {
      await signOut(auth);
      setShowProfileMenu(false);
      navigate("/");
    } catch (error) {
      console.error("Error signing out:", error);
    }
  };

  return (
    <nav style={styles.navbar}>
      {/* Left - Logo */}
      <div style={styles.logo}>
        <Link to="/" style={styles.logoText}>
          MyStore
        </Link>
      </div>

      {/* Middle - Navigation */}
      <div style={styles.links}>
        <Link to="/" style={styles.link}>
          Home
        </Link>
        <Link to="/products" style={styles.link}>
          Products
        </Link>
        <Link to="/about" style={styles.link}>
          About
        </Link>
      </div>

      {/* Right - Icons */}
      <div style={styles.icons}>
        <Link to="/wishlist" style={styles.icon}>
          ❤️ Wishlist
        </Link>

        <Link to="/cart" style={styles.icon}>
          🛒 Cart
          {cart.length > 0 && <span style={styles.badge}>{cart.length}</span>}
        </Link>
        
        {user ? (
          <div ref={profileRef} style={styles.profileContainer}>
            <button
              style={styles.profileButton}
              onClick={() => setShowProfileMenu(!showProfileMenu)}
              onMouseEnter={(e) => {
                e.target.style.backgroundColor = "#f5f5f5";
              }}
              onMouseLeave={(e) => {
                e.target.style.backgroundColor = "transparent";
              }}
            >
              <div style={styles.profileAvatar}>
                {user.photoURL ? (
                  <img 
                    src={user.photoURL} 
                    alt="Profile" 
                    style={styles.avatarImage}
                  />
                ) : (
                  <span style={styles.avatarInitials}>
                    {user.displayName 
                      ? user.displayName.charAt(0).toUpperCase()
                      : user.email?.charAt(0).toUpperCase() || "U"}
                  </span>
                )}
              </div>
              <span style={styles.profileName}>
                {user.displayName || user.email?.split("@")[0] || "User"}
              </span>
              <span style={styles.dropdownArrow}>▼</span>
            </button>
            
            {showProfileMenu && (
              <div style={styles.profileMenu}>
                <div style={styles.profileMenuHeader}>
                  <div style={styles.profileMenuAvatar}>
                    {user.photoURL ? (
                      <img 
                        src={user.photoURL} 
                        alt="Profile" 
                        style={styles.menuAvatarImage}
                      />
                    ) : (
                      <span style={styles.menuAvatarInitials}>
                        {user.displayName 
                          ? user.displayName.charAt(0).toUpperCase()
                          : user.email?.charAt(0).toUpperCase() || "U"}
                      </span>
                    )}
                  </div>
                  <div style={styles.profileMenuInfo}>
                    <div style={styles.profileMenuName}>
                      {user.displayName || "User"}
                    </div>
                    <div style={styles.profileMenuEmail}>
                      {user.email}
                    </div>
                  </div>
                </div>
                <div style={styles.profileMenuDivider}></div>
                <Link 
                  to="/dashboard" 
                  style={styles.profileMenuItem}
                  onClick={() => setShowProfileMenu(false)}
                >
                  📊 Dashboard
                </Link>
                <button
                  style={styles.profileMenuItem}
                  onClick={handleLogout}
                >
                  🚪 Logout
                </button>
              </div>
            )}
          </div>
        ) : (
          <>
            <Link 
              to="/register" 
              style={styles.signupBtn}
              onMouseEnter={(e) => {
                e.target.style.backgroundColor = "#5568d3";
                e.target.style.transform = "translateY(-2px)";
                e.target.style.boxShadow = "0 4px 12px rgba(102, 126, 234, 0.4)";
              }}
              onMouseLeave={(e) => {
                e.target.style.backgroundColor = "#667eea";
                e.target.style.transform = "translateY(0)";
                e.target.style.boxShadow = "0 2px 8px rgba(102, 126, 234, 0.3)";
              }}
            >
              Sign Up
            </Link>
            <Link 
              to="/login" 
              style={styles.loginBtn}
              onMouseEnter={(e) => {
                e.target.style.backgroundColor = "#667eea";
                e.target.style.color = "#fff";
                e.target.style.transform = "translateY(-2px)";
              }}
              onMouseLeave={(e) => {
                e.target.style.backgroundColor = "transparent";
                e.target.style.color = "#667eea";
                e.target.style.transform = "translateY(0)";
              }}
            >
              Login
            </Link>
          </>
        )}
      </div>
    </nav>
  );
}

export default Navbar;

/* 🔽 Inline Styles */
const styles = {
  navbar: {
    height: "70px",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "0 40px",
    backgroundColor: "#ffffff",
    boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
    position: "sticky",
    top: 0,
    zIndex: 1000,
  },
  logo: {
    flex: 1,
  },
  logoText: {
    fontSize: "1.6rem",
    fontWeight: "bold",
    color: "#667eea",
    textDecoration: "none",
  },
  links: {
    flex: 2,
    display: "flex",
    justifyContent: "center",
    gap: "30px",
  },
  link: {
    textDecoration: "none",
    fontSize: "1rem",
    color: "#333",
    fontWeight: "500",
  },
  icons: {
    flex: 1,
    display: "flex",
    justifyContent: "flex-end",
    gap: "20px",
  },
  icon: {
    textDecoration: "none",
    fontSize: "0.95rem",
    color: "#333",
    fontWeight: "500",
  },
  badge: {
    position: "absolute",
    top: "-8px",
    right: "-12px",
    backgroundColor: "#667eea",
    color: "#fff",
    borderRadius: "50%",
    width: "20px",
    height: "20px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "0.75rem",
    fontWeight: "bold",
  },
  signupBtn: {
    textDecoration: "none",
    padding: "10px 20px",
    backgroundColor: "#667eea",
    color: "#fff",
    borderRadius: "8px",
    fontSize: "0.95rem",
    fontWeight: "600",
    transition: "all 0.3s ease",
    boxShadow: "0 2px 8px rgba(102, 126, 234, 0.3)",
  },
  loginBtn: {
    textDecoration: "none",
    padding: "10px 20px",
    backgroundColor: "transparent",
    color: "#667eea",
    borderRadius: "8px",
    fontSize: "0.95rem",
    fontWeight: "600",
    border: "2px solid #667eea",
    transition: "all 0.3s ease",
  },
  profileContainer: {
    position: "relative",
  },
  profileButton: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    padding: "8px 16px",
    backgroundColor: "transparent",
    border: "2px solid #e0e0e0",
    borderRadius: "25px",
    cursor: "pointer",
    transition: "all 0.3s ease",
    fontSize: "0.95rem",
    fontWeight: "500",
    color: "#333",
  },
  profileAvatar: {
    width: "32px",
    height: "32px",
    borderRadius: "50%",
    backgroundColor: "#667eea",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
  },
  avatarImage: {
    width: "100%",
    height: "100%",
    objectFit: "cover",
  },
  avatarInitials: {
    color: "#fff",
    fontSize: "0.9rem",
    fontWeight: "600",
  },
  profileName: {
    maxWidth: "120px",
    overflow: "hidden",
    textOverflow: "ellipsis",
    whiteSpace: "nowrap",
  },
  dropdownArrow: {
    fontSize: "0.7rem",
    color: "#666",
    transition: "transform 0.3s ease",
  },
  profileMenu: {
    position: "absolute",
    top: "calc(100% + 10px)",
    right: 0,
    backgroundColor: "#fff",
    borderRadius: "12px",
    boxShadow: "0 8px 24px rgba(0,0,0,0.15)",
    minWidth: "250px",
    zIndex: 1000,
    overflow: "hidden",
  },
  profileMenuHeader: {
    padding: "20px",
    display: "flex",
    alignItems: "center",
    gap: "15px",
    backgroundColor: "#f8f9fa",
  },
  profileMenuAvatar: {
    width: "50px",
    height: "50px",
    borderRadius: "50%",
    backgroundColor: "#667eea",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
    flexShrink: 0,
  },
  menuAvatarImage: {
    width: "100%",
    height: "100%",
    objectFit: "cover",
  },
  menuAvatarInitials: {
    color: "#fff",
    fontSize: "1.2rem",
    fontWeight: "600",
  },
  profileMenuInfo: {
    flex: 1,
    minWidth: 0,
  },
  profileMenuName: {
    fontSize: "1rem",
    fontWeight: "600",
    color: "#333",
    marginBottom: "4px",
    overflow: "hidden",
    textOverflow: "ellipsis",
    whiteSpace: "nowrap",
  },
  profileMenuEmail: {
    fontSize: "0.85rem",
    color: "#666",
    overflow: "hidden",
    textOverflow: "ellipsis",
    whiteSpace: "nowrap",
  },
  profileMenuDivider: {
    height: "1px",
    backgroundColor: "#e0e0e0",
    margin: "8px 0",
  },
  profileMenuItem: {
    display: "block",
    width: "100%",
    padding: "12px 20px",
    textAlign: "left",
    backgroundColor: "transparent",
    border: "none",
    fontSize: "0.95rem",
    color: "#333",
    cursor: "pointer",
    transition: "background-color 0.2s ease",
    textDecoration: "none",
  },
};
