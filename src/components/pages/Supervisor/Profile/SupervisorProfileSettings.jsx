import React, { useState } from 'react';
import './SupervisorProfileSettings.css'

const SupervisorProfileSettings = () => {
    const [profileData, setProfileData] = useState({
        fullName: 'Supervisor Name',
        email: 'supervisor@company.com',
        phone: '+1 (555) 123-4567',
        department: 'IT',
        profilePic: 'https://via.placeholder.com/150',
    });

    const [isEditing, setIsEditing] = useState(false);
    const [showToast, setShowToast] = useState(false);

    const handleEdit = () => {
        setIsEditing(true);
    };

    const handleCancel = () => {
        setIsEditing(false);
    };

    const handleSave = (e) => {
        e.preventDefault();
        setIsEditing(false);
        setShowToast(true);
    };

    const handleProfileChange = (e) => {
        const { id, value } = e.target;
        setProfileData({ ...profileData, [id]: value });
    };

    const handleProfilePicChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (event) => {
                setProfileData({ ...profileData, profilePic: event.target.result });
            };
            reader.readAsDataURL(file);
        }
    };
    const handlePasswordToggle = (e) => {
        const targetId = e.target.getAttribute('data-target');
        const targetInput = document.getElementById(targetId);
        if (targetInput) {  // Check if the input exists
            const icon = e.target.querySelector('i');
            if (targetInput.type === 'password') {
                targetInput.type = 'text';
                icon.classList.remove('bi-eye-slash');
                icon.classList.add('bi-eye');
            } else {
                targetInput.type = 'password';
                icon.classList.add('bi-eye-slash');
                icon.classList.remove('bi-eye');
            }
        } else {
            console.error('Target input not found:', targetId);
        }
    };
    
    return (
<div className="container py-5">
<div className="row justify-content-center">
    <div className="col-lg-8">
        <div className="card shadow">
            <div className="card-header bg-primary text-white">
                <h4 className="mb-0">Supervisor Profile Settings</h4>
            </div>
<div className="card-body">
{/* Profile Section */}
<div className="text-center mb-4">
    <div className="position-relative d-inline-block">
        <img
            id="profilePreview"
            src={profileData.profilePic}
            className="profile-pic rounded-circle border border-4 border-white shadow-sm"
            alt="Profile Pic"
            onClick={() => isEditing && document.getElementById('profileUpload').click()}
        />
        <input
            type="file"
            id="profileUpload"
            className="d-none"
            accept="image/*"
            onChange={handleProfilePicChange}
        />
    </div>
    <h3 className="mt-3 mb-0">{profileData.fullName}</h3>
    <div className="text-muted">
        <a href="/cdn-cgi/l/email-protection" className="__cf_email__">
            {profileData.email}
        </a>
    </div>
    <div className="badge bg-info mt-2">{profileData.department}</div>
</div>

{/* Edit Profile Form */}
<form onSubmit={handleSave}>
    <div className="mb-3">
        <label htmlFor="fullName" className="form-label">Full Name</label>
        <input
            type="text"
            className="form-control"
            id="fullName"
            value={profileData.fullName}
            disabled={!isEditing}
            onChange={handleProfileChange}
        />
    </div>
    <div className="mb-3">
        <label htmlFor="email" className="form-label">Email</label>
        <input
            type="email"
            className="form-control"
            id="email"
            value={profileData.email}
            disabled={!isEditing}
            onChange={handleProfileChange}
        />
    </div>
    <div className="mb-3">
        <label htmlFor="phone" className="form-label">Phone Number</label>
        <input
            type="tel"
            className="form-control"
            id="phone"
            value={profileData.phone}
            disabled={!isEditing}
            onChange={handleProfileChange}
        />
    </div>
    <div className="mb-3">
        <label htmlFor="department" className="form-label">Department</label>
        <select
            className="form-select"
            id="department"
            value={profileData.department}
            disabled={!isEditing}
            onChange={handleProfileChange}
        >
            <option>IT</option>
            <option>HR</option>
            <option>Finance</option>
            <option>Operations</option>
        </select>
    </div>

    <div className="d-flex justify-content-end mt-4">
        {isEditing && (
            <>
                <button type="button" className="btn btn-outline-secondary me-2" onClick={handleCancel}>
                    Cancel
                </button>
                <button type="submit" className="btn btn-primary">Save Changes</button>
            </>
        )}
        {!isEditing && (
            <button type="button" className="btn btn-primary" onClick={handleEdit}>
                Edit Profile
            </button>
        )}
    </div>
</form>

<hr className="section-divider" />

{/* Change Password Section */}
<h5 className="mb-4">Change Password</h5>
<form>
    <div className="mb-3">
        <label htmlFor="currentPassword" className="form-label">Current Password</label>
        <div className="input-group">
            <input type="password" className="form-control" id="currentPassword" required />
            <span
                className="input-group-text password-toggle"
                data-target="currentPassword"
                onClick={handlePasswordToggle}
            >
                <i className="bi bi-eye-slash"></i>
            </span>
        </div>
    </div>
    <div className="mb-3">
        <label htmlFor="newPassword" className="form-label">New Password</label>
        <div className="input-group">
            <input type="password" className="form-control" id="newPassword" required />
            <span
                className="input-group-text password-toggle"
                data-target="newPassword"
                onClick={handlePasswordToggle}
            >
                <i className="bi bi-eye-slash"></i>
            </span>
        </div>
        <div className="form-text">Minimum 8 characters with letters and numbers</div>
    </div>
    <div className="mb-3">
        <label htmlFor="confirmPassword" className="form-label">Confirm New Password</label>
        <div className="input-group">
            <input type="password" className="form-control" id="confirmPassword" required />
            <span
                className="input-group-text password-toggle"
                data-target="confirmPassword"
                onClick={handlePasswordToggle}
            >
                <i className="bi bi-eye-slash"></i>
            </span>
        </div>
    </div>
    <div className="d-flex justify-content-end">
        <button type="submit" className="btn btn-primary">Update Password</button>
    </div>
                </form>
            </div>
        </div>
    </div>
</div>

            {/* Toast Notifications */}
            {showToast && (
                <div className="position-fixed bottom-0 end-0 p-3" style={{ zIndex: 11 }}>
                    <div className="toast show" role="alert">
                        <div className="toast-header bg-success text-white">
                            <strong className="me-auto">Success</strong>
                            <button type="button" className="btn-close btn-close-white" onClick={() => setShowToast(false)}></button>
                        </div>
                        <div className="toast-body">
                            Profile updated successfully!
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default SupervisorProfileSettings;
