import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

function Login() {

    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        user_id: "",
        password: ""
    });

    const [isLoading, setIsLoading] = useState(false);

    function handleChange(e) {

        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    }

    async function handleSubmit(e) {

        e.preventDefault();

        if (!formData.user_id.trim() || !formData.password.trim()) {

            alert("Please fill all required fields");

            return;
        }

        setIsLoading(true);

        try {

            const response = await API.post("/login", formData);

            alert(response.data.message || "Login successful!");

            navigate("/"); // Redirect to Home page on success

        } catch (error) {

            console.error(error);

            let errMsg = "Login failed";

            if (error.response?.data?.detail) {

                if (Array.isArray(error.response.data.detail)) {

                    errMsg = error.response.data.detail
                        .map(err => {
                            const field = err.loc && err.loc.length > 1 ? err.loc.slice(1).join(".") : "";
                            return `${field ? `Field '${field}': ` : ""}${err.msg}`;
                        })
                        .join("\n");

                } else if (typeof error.response.data.detail === "string") {

                    errMsg = error.response.data.detail;
                }

            } else if (error.message) {

                errMsg = error.message;
            }

            alert(errMsg);

        } finally {

            setIsLoading(false);
        }
    }

    return (

        <div style={styles.page} className="fade-in">

            <div style={styles.card} className="glass-card">

                <h1 style={styles.title}>
                    Welcome Back
                </h1>

                <p style={styles.subtitle}>
                    Login to your account to continue
                </p>

                <form onSubmit={handleSubmit} style={styles.form}>

                    <div style={styles.formGroup}>

                        <label style={styles.label}>Username *</label>

                        <input
                            className="form-input"
                            type="text"
                            name="user_id"
                            placeholder="Enter your username"
                            value={formData.user_id}
                            onChange={handleChange}
                            required
                        />

                    </div>

                    <div style={styles.formGroup}>

                        <label style={styles.label}>Password *</label>

                        <input
                            className="form-input"
                            type="password"
                            name="password"
                            placeholder="Enter your password"
                            value={formData.password}
                            onChange={handleChange}
                            required
                        />

                    </div>

                    <button
                        type="submit"
                        className="btn-primary"
                        style={styles.button}
                        disabled={isLoading}
                    >
                        {isLoading ? "Logging in..." : "Login"}
                    </button>

                </form>

                <div style={styles.footer}>
                    Don't have an account? <span style={styles.link} onClick={() => navigate("/signup")}>Create Account</span>
                </div>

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
        maxWidth: "460px",
    },

    title: {
        textAlign: "center",
        marginBottom: "8px",
        fontSize: "32px",
        fontWeight: "800",
        background: "linear-gradient(to right, #ffffff, #c7d2fe)",
        WebkitBackgroundClip: "text",
        WebkitTextFillColor: "transparent"
    },

    subtitle: {
        textAlign: "center",
        color: "#94a3b8",
        marginBottom: "30px",
        fontSize: "16px"
    },

    form: {
        display: "flex",
        flexDirection: "column",
        gap: "20px"
    },

    formGroup: {
        display: "flex",
        flexDirection: "column"
    },

    label: {
        display: "block",
        fontSize: "13px",
        fontWeight: "600",
        color: "#94a3b8",
        marginBottom: "6px",
        letterSpacing: "0.5px"
    },

    button: {
        marginTop: "10px",
        width: "100%",
        display: "flex",
        justifyContent: "center",
        alignItems: "center"
    },

    footer: {
        textAlign: "center",
        marginTop: "25px",
        color: "#64748b",
        fontSize: "14px"
    },

    link: {
        color: "#818cf8",
        cursor: "pointer",
        fontWeight: "600",
        marginLeft: "5px",
        textDecoration: "underline",
        transition: "color 0.2s"
    }
};

export default Login;