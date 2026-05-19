
import React, { useState } from 'react';

export default function Sidebar({ onNavigate, activePage = 'dashboard' }) {
	const [collapsed, setCollapsed] = useState(false);
	const [selected, setSelected] = useState(activePage);

	const sections = [
		{ label: 'Main', items: [{ id: 'dashboard', icon: '⊞', label: 'Dashboard' }] },
		{
			label: 'RedSeller',
			items: [
				{ id: 'rs-personal', icon: '👤', label: 'Personal Data' },
				{ id: 'rs-weekly', icon: '📋', label: 'Weekly Plan' },
				{ id: 'rs-daily', icon: '📓', label: 'Daily Report' }
			]
		},
		{
			label: 'Onboarding & Activation',
			items: [
				{ id: 'oa-personal', icon: '👤', label: 'Personal Data' },
				{ id: 'oa-weekly', icon: '📋', label: 'Weekly Plan' },
				{ id: 'oa-daily', icon: '📓', label: 'Daily Report' }
			]
		},
		{ label: 'Reports', items: [{ id: 'download', icon: '⬇', label: 'Download Center' }] }
	];

	function handleLogoClick() {
		setCollapsed(c => !c);
	}

	function handleNav(id) {
		setSelected(id);
		if (typeof onNavigate === 'function') onNavigate(id);
	}

	const logoBoxStyle = {
		width: 34,
		height: 34,
		background: '#E63946',
		borderRadius: 8,
		display: 'flex',
		alignItems: 'center',
		justifyContent: 'center',
		color: '#fff',
		fontWeight: 700,
		fontSize: 14,
		flexShrink: 0
	};

	const navItemStyle = (active) => ({
		display: 'flex',
		alignItems: 'center',
		gap: 10,
		padding: '8px 10px',
		borderRadius: 7,
		cursor: 'pointer',
		color: active ? '#E63946' : '#6b7280',
		fontWeight: 600,
		fontSize: 13,
		margin: '0 6px'
	});

	return (
		<aside className='sidebar'>
			<div style={{ padding: 14, borderBottom: '1px solid #e5e7eb', display: 'flex', alignItems: 'center', gap: 10 }}>
				<div style={{ display: 'flex', alignItems: 'center', gap: 10, cursor: 'pointer' }} onClick={handleLogoClick}>
					<div style={logoBoxStyle}>RD</div>
					{!collapsed && (
						<div>
							<div style={{ fontSize: 13, fontWeight: 700 }}>RedDoorz IMS</div>
							<div style={{ fontSize: 11, color: '#6b7280' }}>Intern Management System</div>
						</div>
					)}
				</div>
			</div>

			<div style={{ padding: 10, overflowY: 'auto', flex: 1 }}>
				{sections.map((sec) => (
					<div key={sec.label} style={{ marginBottom: 8 }}>
						{!collapsed && (
							<div style={{ fontSize: 10, fontWeight: 700, textTransform: 'uppercase', color: '#9ca3af', padding: '6px 8px' }}>
								{sec.label}
							</div>
						)}
						<div>
							{sec.items.map(item => (
								<div
									key={item.id}
									onClick={() => handleNav(item.id)}
									style={navItemStyle(selected === item.id)}
								>
									<div style={{ width: 22, textAlign: 'center' }}>{item.icon}</div>
									{!collapsed && <div>{item.label}</div>}
								</div>
							))}
						</div>
					</div>
				))}
			</div>

			<div style={{ padding: 12, borderTop: '1px solid #e5e7eb' }}>
				<div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
					<div style={{ width: 32, height: 32, borderRadius: '50%', background: '#E63946', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700 }}>
						B
					</div>
					{!collapsed && (
						<div style={{ minWidth: 0 }}>
							<div style={{ fontSize: 12.5, fontWeight: 600 }}>Budi Santoso</div>
							<div style={{ fontSize: 11, color: '#6b7280' }}>RedSeller</div>
						</div>
					)}
				</div>
			</div>
		</aside>
	);
}
