import React from "react";

function Profile() {
  return (
    <div style={styles.page}>
      <h2>👤 Profile</h2>
      <p>Name: Vidhyasree</p>
      <p>Email: user@example.com</p>
    </div>
  );
}

const styles = {
  page: {
    color: "#fff",
    marginTop: "50px"
  }
};

export default Profile;