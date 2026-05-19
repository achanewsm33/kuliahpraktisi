import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Register() {
	const [open, setOpen] = useState(true);
	const navigate = useNavigate();
	const [form, setForm] = useState({
		name: "",
		email: "",
		university: "",
		major: "",
		team: "",
		period: "",
		password: "",
		password2: "",
	});
	const [isMobile, setIsMobile] = useState(false);
	const [step, setStep] = useState(1);

	useEffect(() => {
		setOpen(true);
	}, []);

	useEffect(() => {
		const check = () => setIsMobile(window.innerWidth <= 768);
		check();
		window.addEventListener("resize", check);
		return () => window.removeEventListener("resize", check);
	}, []);

	const emailValid = (email) => /\S+@\S+\.\S+/.test(email);

	const isValid =
		// on step 2 validation: email valid and passwords match
		(step === 2 && emailValid(form.email) && form.password.length >= 6 && form.password === form.password2) ||
		// allow next on step 1 even if not all fields filled
		step === 1;

	const handleChange = (e) => {
		const { name, value } = e.target;
		setForm((s) => ({ ...s, [name]: value }));
	};

	const handleSubmit = (e) => {
		e.preventDefault();
		if (!isValid) {
			alert("Mohon isi semua field dengan benar.");
			return;
		}
		// lakukan aksi pendaftaran di sini (API call, dsb.)
		console.log("Submitted:", form);
		alert("Pendaftaran berhasil.");
		setOpen(false);
		navigate("/");
	};

	const handleClose = () => {
		setOpen(false);
		navigate("/");
	};

	if (!open) return null;

	return (
		<div style={styles.backdrop}>
			<div  className="form-container"  role="dialog" aria-modal="true">
				<div className="content-justify-spabet">
					<h2 style={{ marginBottom: 8 }}>Sign Up</h2>
					<button onClick={handleClose} aria-label="Tutup" className="btn-close"><span className="btn-close__icon">✕</span></button>
				</div>
				<form onSubmit={handleSubmit} style={styles.form}>
					{step === 1 && (
						<>
							<label style={styles.label}>
								Nama
								<input
									className="input-field"
									name="name"
									autocomplete="name"
									value={form.name}
									onChange={handleChange}
								/>
								</label>

							<label style={styles.label}>
								University
								<input
									className="input-field"
									name="university"
									autocomplete="organization"
									value={form.university}
									onChange={handleChange}
								/>
							</label>

							<label style={styles.label}>
								Major
								<input
									className="input-field"
									name="major"
									autocomplete="off"
									value={form.major}
									onChange={handleChange}
								/>
							</label>

							<label style={styles.label}>
								Team
								<select
									className="input-field"
									style={styles.input}
									name="team"
									value={form.team}
									onChange={handleChange}
									autocomplete="off"
								>
									<option value="">-- Select Team --</option>
									<option value="Redseller Support">Redseller Support</option>
									<option value="On boarding & Activation Team">On boarding & Activation Team</option>
									<option value="Redseller Team">Redseller Team</option>
								</select>
							</label>

							<label style={styles.label}>
								Periode Intern
								<input
									className="input-field"
									type="text"
									name="period"
									placeholder="Jan – Jun 2026"
									autocomplete="off"
									value={form.period}
									onChange={handleChange}
								/>
							</label>

							<div style={styles.actions}>
								<button
									type="button"
									style={styles.button}
									onClick={() => {
										if (!form.name.trim()) return alert("Masukkan nama terlebih dahulu.");
										setStep(2);
									}}
								>
									Next
								</button>
							</div>
						</>
					)}

					{step === 2 && (
						<>
							<label style={styles.label}>
								Email
								<input
									className="input-field"
									name="email"
									type="email"
									autocomplete="email"
									value={form.email}
									onChange={handleChange}
								/>
							</label>

							<label style={styles.label}>
								Password
								<input
									className="input-field"
									name="password"
									type="password"
									autocomplete="new-password"
									value={form.password}
									onChange={handleChange}
								/>
							</label>

							<label style={styles.label}>
								Konfirmasi Password
								<input
									className="input-field"
									name="password2"
									type="password"
									autocomplete="new-password"
									value={form.password2}
									onChange={handleChange}
								/>
							</label>

							<div style={{ display: "flex", gap: 8, justifyContent: "flex-end", marginTop: 6 }}>
								<button type="button" style={styles.button} onClick={() => setStep(1)}>
									Back
								</button>
								<button type="submit" style={styles.button} disabled={!isValid}>
									Daftar
								</button>
							</div>
						</>
					)}
				</form>
			</div>
		</div>
	);
}

const styles = {
	backdrop: {
		position: "fixed",
		inset: 0,
		backgroundColor: "rgba(0,0,0,0.5)",
		display: "flex",
		alignItems: "center",
		justifyContent: "center",
		zIndex: 9999,
		padding: 20,
	},
	modal: {
		width: 480,
		maxWidth: "100%",
		background: "#fff",
		borderRadius: 8,
		padding: 20,
		boxShadow: "0 8px 24px rgba(0,0,0,0.2)",
	},
	form: {
		display: "flex",
		flexDirection: "column",
		gap: 12,
	},
	label: {
		display: "flex",
		flexDirection: "column",
		fontSize: 14,
		color: "#111",
	},
	input: {
		marginTop: 6,
		padding: "8px 10px",
		fontSize: 14,
		borderRadius: 4,
		border: "1px solid #ccc",
	},
	actions: {
		display: "flex",
		justifyContent: "flex-end",
		marginTop: 6,
	},
	button: {
		padding: "8px 14px",
		borderRadius: 4,
		border: "none",
		background: "#007bff",
		color: "#fff",
		cursor: "pointer",
		fontSize: 14,
	},
	close: {
		background: "transparent",
		border: "none",
		fontSize: 18,
		cursor: "pointer",
	},
};

