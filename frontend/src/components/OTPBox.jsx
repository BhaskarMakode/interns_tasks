import { useState } from "react";
import API from "../services/api";

function OTPBox({ phoneNo, otp, setOtp, onVerified }) {

    const [sentOtp, setSentOtp] = useState("");

    const [isSending, setIsSending] = useState(false);

    const [isVerifying, setIsVerifying] = useState(false);

    const [verified, setVerified] = useState(false);

    async function sendOTP() {

        if (!phoneNo) {

            alert("Enter phone number first");

            return;
        }

        setIsSending(true);

        try {

            const response = await API.post(
                `/send-otp?phone_no=${phoneNo}`
            );

            console.log(response.data);

            const backendOtp = response.data.otp;

            setSentOtp(backendOtp);

            alert(`TESTING OTP: ${backendOtp}\n(In production this would send a secure SMS)`);

        } catch (error) {

            console.error(error);

            alert(error.response?.data?.detail || "Failed to send OTP. Ensure number is a 10-digit Indian mobile number.");

        } finally {

            setIsSending(false);
        }
    }

    async function verifyOTP() {

        if (!otp) {

            alert("Please enter the OTP first");

            return;
        }

        setIsVerifying(true);

        try {

            const response = await API.post(
                `/verify-otp?phone_no=${phoneNo}&otp=${otp}`
            );

            alert(response.data.message);

            setVerified(true);

            onVerified(true);

        } catch (error) {

            console.error(error);

            setVerified(false);

            onVerified(false);

            alert("Invalid OTP. Please check the code and try again.");

        } finally {

            setIsVerifying(false);
        }
    }

    return (

        <div style={styles.container}>

            <div style={styles.row}>

                <button
                    type="button"
                    className="btn-secondary"
                    style={{
                        ...styles.sendButton,
                        borderColor: sentOtp ? "rgba(99, 102, 241, 0.4)" : "rgba(255, 255, 255, 0.1)",
                        color: sentOtp ? "#818cf8" : "#e2e8f0"
                    }}
                    onClick={sendOTP}
                    disabled={isSending || verified}
                >
                    {isSending ? "Sending..." : sentOtp ? "Resend OTP" : "Send OTP"}
                </button>

                {
                    sentOtp && (

                        <span style={styles.badge}>
                            OTP Sent
                        </span>
                    )
                }

            </div>

            {
                sentOtp && (

                    <div style={styles.verificationArea} className="fade-in">

                        <label style={styles.label}>Enter Verification Code *</label>

                        <div style={styles.row}>

                            <input
                                className="form-input"
                                style={styles.input}
                                type="text"
                                placeholder="6-digit code"
                                value={otp}
                                onChange={(e) => setOtp(e.target.value)}
                                disabled={verified}
                            />

                            <button
                                type="button"
                                className="btn-primary"
                                style={{
                                    ...styles.verifyButton,
                                    background: verified ? "linear-gradient(135deg, #10b981 0%, #059669 100%)" : "linear-gradient(135deg, #6366f1 0%, #4f46e5 100%)",
                                    boxShadow: verified ? "0 4px 14px 0 rgba(16, 185, 129, 0.4)" : "0 4px 14px 0 rgba(99, 102, 241, 0.4)"
                                }}
                                onClick={verifyOTP}
                                disabled={isVerifying || verified}
                            >
                                {isVerifying ? "Verifying..." : verified ? "✓ Verified" : "Verify Code"}
                            </button>

                        </div>

                    </div>
                )
            }

        </div>
    );
}

const styles = {

    container: {
        display: "flex",
        flexDirection: "column",
        gap: "15px",
        marginTop: "10px"
    },

    row: {
        display: "flex",
        alignItems: "center",
        gap: "12px"
    },

    label: {
        display: "block",
        fontSize: "12px",
        fontWeight: "600",
        color: "#94a3b8",
        marginBottom: "6px",
        letterSpacing: "0.5px"
    },

    sendButton: {
        padding: "10px 18px",
        fontSize: "14px"
    },

    badge: {
        fontSize: "12px",
        fontWeight: "600",
        color: "#34d399",
        background: "rgba(52, 211, 153, 0.1)",
        padding: "4px 10px",
        borderRadius: "20px",
        border: "1px solid rgba(52, 211, 153, 0.2)"
    },

    verificationArea: {
        display: "flex",
        flexDirection: "column"
    },

    input: {
        flex: 1,
        letterSpacing: "2px",
        textAlign: "center",
        fontWeight: "bold",
        fontSize: "16px"
    },

    verifyButton: {
        padding: "12px 20px",
        fontSize: "14px"
    }
};

export default OTPBox;