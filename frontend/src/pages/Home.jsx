import { useNavigate } from "react-router-dom";

function Home() {

    const navigate = useNavigate();

    function handleLogout() {

        alert("Logged out successfully");

        navigate("/login");
    }

    return (

        <div style={styles.page} className="fade-in">

            <div style={styles.card} className="glass-card">

                <div style={styles.header}>

                    <div style={styles.avatar}>U</div>

                    <div style={styles.userInfo}>

                        <h2 style={styles.welcomeText}>Hello, Intern!</h2>

                        <p style={styles.statusText}>Role: Advanced System User</p>

                    </div>

                </div>

                <div style={styles.divider} />

                <h1 style={styles.title}>
                    Dashboard Overview
                </h1>

                <p style={styles.subtitle}>
                    You have successfully navigated through the dynamic OTP and Captcha verification system.
                </p>

                <div style={styles.grid}>

                    <div style={styles.widget}>

                        <div style={styles.widgetHeader}>Security Shield</div>

                        <div style={styles.widgetValue}>100% Active</div>

                    </div>

                    <div style={styles.widget}>

                        <div style={styles.widgetHeader}>OTP Verification</div>

                        <div style={styles.widgetValue}>Completed</div>

                    </div>

                </div>

                <button
                    className="btn-primary"
                    style={styles.button}
                    onClick={handleLogout}
                >
                    Logout Securely
                </button>

            </div>

        </div>
    );
}

const styles = {

    page: {
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: "20px"
    },

    card: {
        width: "100%",
        maxWidth: "600px",
    },

    header: {
        display: "flex",
        alignItems: "center",
        gap: "15px",
        marginBottom: "20px"
    },

    avatar: {
        width: "50px",
        height: "50px",
        borderRadius: "50%",
        background: "linear-gradient(135deg, #6366f1 0%, #4f46e5 100%)",
        color: "white",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontWeight: "bold",
        fontSize: "20px",
        boxShadow: "0 0 15px rgba(99, 102, 241, 0.4)"
    },

    userInfo: {
        display: "flex",
        flexDirection: "column"
    },

    welcomeText: {
        fontSize: "20px",
        fontWeight: "700",
        color: "#ffffff"
    },

    statusText: {
        fontSize: "13px",
        color: "#94a3b8"
    },

    divider: {
        height: "1px",
        background: "rgba(255, 255, 255, 0.08)",
        marginBottom: "25px"
    },

    title: {
        fontSize: "28px",
        fontWeight: "800",
        background: "linear-gradient(to right, #ffffff, #c7d2fe)",
        WebkitBackgroundClip: "text",
        WebkitTextFillColor: "transparent",
        marginBottom: "10px"
    },

    subtitle: {
        color: "#94a3b8",
        fontSize: "15px",
        lineHeight: "1.6",
        marginBottom: "30px"
    },

    grid: {
        display: "flex",
        gap: "15px",
        marginBottom: "30px",
        flexWrap: "wrap"
    },

    widget: {
        flex: 1,
        minWidth: "140px",
        background: "rgba(255, 255, 255, 0.02)",
        border: "1px solid rgba(255, 255, 255, 0.05)",
        borderRadius: "12px",
        padding: "16px",
        display: "flex",
        flexDirection: "column",
        gap: "6px"
    },

    widgetHeader: {
        fontSize: "12px",
        fontWeight: "600",
        color: "#64748b",
        textTransform: "uppercase",
        letterSpacing: "0.5px"
    },

    widgetValue: {
        fontSize: "18px",
        fontWeight: "700",
        color: "#818cf8"
    },

    button: {
        width: "100%",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "linear-gradient(135deg, #ef4444 0%, #dc2626 100%)",
        boxShadow: "0 4px 14px 0 rgba(239, 68, 68, 0.4)"
    }
};

export default Home;