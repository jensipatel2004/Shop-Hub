import Navbar from "../components/Navbar/Navbar";
import Footer from "../components/Footer/Footer";
import "./Profile.css";

function Profile() {

  const username = localStorage.getItem("username");
  const email = localStorage.getItem("email");

  return (
    <>
      <Navbar />

      <div className="profile-container">
        <div className="profile-card">

          <h1>User Profile</h1>

          <h3>
            Username:{" "}
            <span>
              {username ? username : "Not Found"}
            </span>
          </h3>

          <h3>
            Email:{" "}
            <span>
              {email ? email : "Not Found"}
            </span>
          </h3>

        </div>
      </div>

      <Footer />
    </>
  );
}

export default Profile;