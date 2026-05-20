import { useState } from "react";

import OTPBox from "./OTPBox";
import Captcha from "./Captcha";

function SignupStep2({
    formData,
    setFormData,
    submitSignup,
    prevStep
}) {

    const [otp, setOtp] = useState("");

    const [otpVerified, setOtpVerified] = useState(false);

    const [captchaText, setCaptchaText] = useState("");

    function handleChange(e) {

        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    }

    function handleSubmit() {

        if (!otpVerified) {

            alert("Please verify OTP");

            return;
        }

        if (!captchaText) {

            alert("Captcha required");

            return;
        }

        submitSignup(otp, captchaText);
    }

    return (

        <div className="fade-in">

            <div style={styles.formGroup}>

                <label style={styles.label}>Indian Mobile Number *</label>

                <input
                    className="form-input"
                    type="text"
                    name="phone_no"
                    placeholder="Enter 10-digit number (e.g. 9876543210)"
                    value={formData.phone_no}
                    onChange={handleChange}
                />

            </div>

            <OTPBox
                phoneNo={formData.phone_no}
                otp={otp}
                setOtp={setOtp}
                onVerified={setOtpVerified}
            />

            <div style={styles.divider} />

            <Captcha
                onValidate={setCaptchaText}
            />

            <div style={styles.actions}>

                <button
                    className="btn-secondary"
                    style={{ flex: 1 }}
                    onClick={prevStep}
                >
                    Back
                </button>

                <button
                    className="btn-primary"
                    style={{ flex: 2 }}
                    onClick={handleSubmit}
                >
                    Complete Signup
                </button>

            </div>

        </div>
    );
}

const styles = {

    formGroup: {
        marginBottom: "20px"
    },

    label: {
        display: "block",
        fontSize: "13px",
        fontWeight: "600",
        color: "#94a3b8",
        marginBottom: "6px",
        letterSpacing: "0.5px"
    },

    divider: {
        height: "1px",
        background: "rgba(255, 255, 255, 0.08)",
        margin: "25px 0"
    },

    actions: {
        display: "flex",
        gap: "12px",
        marginTop: "30px"
    }
};

export default SignupStep2;