import React, { useState } from "react";

function ProfileModal({ user, setUser, onClose }) {
  const [name, setName] = useState(user.name);
  const [image, setImage] = useState(user.image);

  const handleImage = (e) => {
    const file = e.target.files[0];
    if (file) setImage(URL.createObjectURL(file));
  };

  return (
    <div style={styles.overlay}>
      <div style={styles.modal}>
        <h3>Edit Profile</h3>

        <img src={image} style={styles.avatar} alt="" />

        <input type="file" onChange={handleImage} />
        <input value={name} onChange={(e) => setName(e.target.value)} />

        <button onClick={() => {
          setUser({ name, image });
          onClose();
        }}>Save</button>

        <button onClick={onClose}>Close</button>
      </div>
    </div>
  );
}

export default ProfileModal;

const styles = {
  overlay: {
    position: "fixed",
    inset: 0,
    background: "rgba(0,0,0,0.6)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center"
  },
  modal: {
    background: "#fff",
    padding: "20px",
    borderRadius: "12px",
    textAlign: "center"
  },
  avatar: {
    width: "80px",
    height: "80px",
    borderRadius: "50%"
  }
};