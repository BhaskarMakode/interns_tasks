import { useEffect, useState } from "react";
import API from "../services/api";

function Captcha({ onValidate }) {

    const [captchaText, setCaptchaText] = useState("");

    const [userInput, setUserInput] = useState("");

    const [isLoading, setIsLoading] = useState(false);

    // =========================
    // Generate Random Captcha
    // =========================
    async function generateCaptcha() {

        setIsLoading(true);

        try {

            const response = await API.get("/captcha");

            setCaptchaText(response.data.captcha);

            setUserInput("");

            onValidate("");

        } catch (error) {

            console.error("Failed to fetch captcha from backend:", error);

            // Fallback local generation
            const chars =
                "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";

            let result = "";

            for (let i = 0; i < 8; i++) {

                result += chars.charAt(
                    Math.floor(Math.random() * chars.length)
                );
            }

            setCaptchaText(result);

            setUserInput("");

            onValidate("");

        } finally {

            setIsLoading(false);
        }
    }

    // =========================
    // Initial Captcha
    // =========================
    useEffect(() => {

        generateCaptcha();

    }, []);

    // =========================
    // Validate Captcha
    // =========================
    useEffect(() => {

        if (
            userInput.trim() === captchaText
        ) {

            // send actual captcha value
            onValidate(captchaText);

        } else {

            onValidate("");
        }

    }, [userInput, captchaText]);

    return (

        <div style={styles.container} className="captcha-container">

            <label style={styles.label}>
                Security Captcha Verification *
            </label>

            <div style={styles.displayRow}>

                <div style={styles.captchaBox}>
                    {isLoading ? "Generating..." : captchaText}
                </div>

                <button
                    type="button"
                    className="btn-secondary"
                    style={styles.refreshButton}
                    onClick={generateCaptcha}
                    disabled={isLoading}
                >
                    Refresh
                </button>

            </div>

            <div style={styles.inputRow}>

                <input
                    className="form-input"
                    style={styles.input}
                    type="text"
                    placeholder="Enter security code above"
                    value={userInput}
                    onChange={(e) =>
                        setUserInput(e.target.value)
                    }
                    maxLength={12}
                />

            </div>

            {
                userInput && (
                    userInput === captchaText ? (

                        <p style={styles.success}>
                            ✓ Security check passed
                        </p>

                    ) : (

                        <p style={styles.error}>
                            ✗ Code does not match
                        </p>
                    )
                )
            }

        </div>
    );
}

const styles = {

    container: {
        width: "100%",
        display: "flex",
        flexDirection: "column",
        gap: "10px"
    },

    label: {
        display: "block",
        fontSize: "13px",
        fontWeight: "600",
        color: "#94a3b8",
        letterSpacing: "0.5px"
    },

    displayRow: {
        display: "flex",
        gap: "12px",
        alignItems: "center"
    },

    captchaBox: {
        flex: 1,
        background: "linear-gradient(135deg, rgba(30, 27, 75, 0.4) 0%, rgba(15, 23, 42, 0.6) 100%)",
        padding: "16px",
        fontSize: "24px",
        letterSpacing: "8px",
        textAlign: "center",
        borderRadius: "12px",
        fontWeight: "800",
        border: "1px solid rgba(255, 255, 255, 0.15)",
        textShadow: "0 0 10px rgba(99, 102, 241, 0.6)",
        color: "#a5b4fc",
        userSelect: "none",
        fontFamily: "'Courier New', Courier, monospace"
    },

    refreshButton: {
        padding: "16px",
        fontSize: "14px",
        whiteSpace: "nowrap"
    },

    inputRow: {
        display: "flex",
        marginTop: "5px"
    },

    input: {
        textAlign: "center",
        fontSize: "15px",
        letterSpacing: "1px"
    },

    success: {
        color: "#34d399",
        fontSize: "13px",
        fontWeight: "600",
        marginTop: "5px",
        display: "flex",
        alignItems: "center",
        gap: "4px"
    },

    error: {
        color: "#f87171",
        fontSize: "13px",
        fontWeight: "600",
        marginTop: "5px",
        display: "flex",
        alignItems: "center",
        gap: "4px"
    }
};

export default Captcha;