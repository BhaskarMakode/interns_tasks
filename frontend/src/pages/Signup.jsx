import { useState } from "react";

import SignupStep1 from "../components/SignupStep1";
import SignupStep2 from "../components/SignupStep2";

import API from "../services/api";

import { useNavigate } from "react-router-dom";

function Signup() {

    const navigate = useNavigate();

    const [step, setStep] = useState(1);

    const [formData, setFormData] = useState({
        first_name: "",
        middle_name: "",
        last_name: "",
        dob: "",
        email: "",
        address: "",
        user_id: "",
        password: "",
        confirm_password: "",
        phone_no: ""
    });

    function nextStep() {

        console.log("Current Form Data:", formData);

        if (
            !formData.first_name.trim() ||
            !formData.last_name.trim() ||
            !formData.email.trim() ||
            !formData.user_id.trim() ||
            !formData.password.trim() ||
            !formData.confirm_password.trim()
        ) {

            alert("Please fill all required fields");

            return;
        }

        if (formData.password !== formData.confirm_password) {

            alert("Passwords do not match");

            return;
        }

        setStep(2);
    }

    async function submitSignup(otp, captcha) {

        try {

            const response = await API.post(
                `/signup?otp=${otp}&captcha=${captcha}`,
                formData
            );

            alert(response.data.message);

            navigate("/login"); // Navigate to Login page on success

        } catch (error) {

            console.error(error);

            let errMsg = "Signup failed";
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
        }
    }

    return (

        <div style={styles.page} className="fade-in">

            <div style={styles.card} className="glass-card">

                {/* Step Indicator */}
                <div style={styles.stepContainer}>

                    <div style={{
                        ...styles.stepCircle,
                        background: step === 1 ? "linear-gradient(135deg, #6366f1, #4f46e5)" : "#1e293b",
                        borderColor: step === 1 ? "#818cf8" : "rgba(255,255,255,0.1)",
                        color: "white"
                    }}>
                        1
                    </div>

                    <div style={{
                        ...styles.stepConnector,
                        background: step === 2 ? "#6366f1" : "rgba(255,255,255,0.1)"
                    }} />

                    <div style={{
                        ...styles.stepCircle,
                        background: step === 2 ? "linear-gradient(135deg, #6366f1, #4f46e5)" : "#1e293b",
                        borderColor: step === 2 ? "#818cf8" : "rgba(255,255,255,0.1)",
                        color: "white"
                    }}>
                        2
                    </div>

                </div>

                <h1 style={styles.title}>
                    Create Account
                </h1>

                <p style={styles.subtitle}>
                    {step === 1 ? "Fill in your profile details" : "Verify your identity"}
                </p>

                {
                    step === 1 ? (

                        <SignupStep1
                            formData={formData}
                            setFormData={setFormData}
                            nextStep={nextStep}
                        />

                    ) : (

                        <SignupStep2
                            formData={formData}
                            setFormData={setFormData}
                            submitSignup={submitSignup}
                            prevStep={() => setStep(1)}
                        />

                    )
                }

                <div style={styles.footer}>
                    Already have an account? <span style={styles.link} onClick={() => navigate("/login")}>Login</span>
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
        maxWidth: "520px",
    },

    stepContainer: {
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        marginBottom: "30px",
        gap: "10px"
    },

    stepCircle: {
        width: "36px",
        height: "36px",
        borderRadius: "50%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontWeight: "bold",
        border: "2px solid",
        fontSize: "14px",
        boxShadow: "0 0 15px rgba(99, 102, 241, 0.2)",
        transition: "all 0.3s ease"
    },

    stepConnector: {
        width: "60px",
        height: "3px",
        borderRadius: "2px",
        transition: "all 0.3s ease"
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

export default Signup;