function SignupStep1({ formData, setFormData, nextStep }) {

    function handleChange(e) {

        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    }

    return (

        <div className="fade-in">

            <div style={styles.grid}>

                {/* Name Row */}
                <div style={styles.row}>

                    <div style={{ flex: 1 }}>

                        <label style={styles.label}>First Name *</label>

                        <input
                            className="form-input"
                            type="text"
                            name="first_name"
                            placeholder="John"
                            value={formData.first_name}
                            onChange={handleChange}
                        />

                    </div>

                    <div style={{ flex: 1 }}>

                        <label style={styles.label}>Last Name *</label>

                        <input
                            className="form-input"
                            type="text"
                            name="last_name"
                            placeholder="Doe"
                            value={formData.last_name}
                            onChange={handleChange}
                        />

                    </div>

                </div>

                {/* Middle Name and Date of Birth */}
                <div style={styles.row}>

                    <div style={{ flex: 1 }}>

                        <label style={styles.label}>Middle Name</label>

                        <input
                            className="form-input"
                            type="text"
                            name="middle_name"
                            placeholder="Optional"
                            value={formData.middle_name || ""}
                            onChange={handleChange}
                        />

                    </div>

                    <div style={{ flex: 1 }}>

                        <label style={styles.label}>Date of Birth</label>

                        <input
                            className="form-input"
                            type="date"
                            name="dob"
                            value={formData.dob || ""}
                            onChange={handleChange}
                        />

                    </div>

                </div>

                {/* Email and Username Row */}
                <div style={styles.row}>

                    <div style={{ flex: 1 }}>

                        <label style={styles.label}>Email Address *</label>

                        <input
                            className="form-input"
                            type="email"
                            name="email"
                            placeholder="john.doe@example.com"
                            value={formData.email}
                            onChange={handleChange}
                        />

                    </div>

                    <div style={{ flex: 1 }}>

                        <label style={styles.label}>Username *</label>

                        <input
                            className="form-input"
                            type="text"
                            name="user_id"
                            placeholder="johndoe123"
                            value={formData.user_id}
                            onChange={handleChange}
                        />

                    </div>

                </div>

                {/* Address textarea */}
                <div>

                    <label style={styles.label}>Address</label>

                    <textarea
                        className="form-input"
                        style={styles.textarea}
                        name="address"
                        placeholder="Enter your street address..."
                        value={formData.address || ""}
                        onChange={handleChange}
                    />

                </div>

                {/* Password Row */}
                <div style={styles.row}>

                    <div style={{ flex: 1 }}>

                        <label style={styles.label}>Password *</label>

                        <input
                            className="form-input"
                            type="password"
                            name="password"
                            placeholder="Min. 6 characters"
                            value={formData.password}
                            onChange={handleChange}
                        />

                    </div>

                    <div style={{ flex: 1 }}>

                        <label style={styles.label}>Confirm Password *</label>

                        <input
                            className="form-input"
                            type="password"
                            name="confirm_password"
                            placeholder="Re-enter password"
                            value={formData.confirm_password}
                            onChange={handleChange}
                        />

                    </div>

                </div>

            </div>

            <button
                type="button"
                className="btn-primary"
                style={styles.button}
                onClick={nextStep}
            >
                Next Step
            </button>

        </div>
    );
}

const styles = {

    grid: {
        display: "flex",
        flexDirection: "column",
        gap: "18px"
    },

    row: {
        display: "flex",
        gap: "15px",
        flexWrap: "wrap"
    },

    label: {
        display: "block",
        fontSize: "13px",
        fontWeight: "600",
        color: "#94a3b8",
        marginBottom: "6px",
        letterSpacing: "0.5px"
    },

    textarea: {
        minHeight: "75px",
        resize: "vertical",
        fontFamily: "inherit"
    },

    button: {
        marginTop: "30px",
        width: "100%",
        display: "flex",
        justifyContent: "center",
        alignItems: "center"
    }
};

export default SignupStep1;