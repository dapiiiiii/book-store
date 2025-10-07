import React, { useState } from "react";
import BackButton from "../Components/BackButton.jsx";
import { useNavigate, useParams } from "react-router-dom";
import Spinner from "../Components/Spinner.jsx";
import axios from "axios";

const DeleteBook = () => {
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { id } = useParams();

  const handleDeleteBook = () => {
    setLoading(true);
    axios
      .delete(`http://localhost:5000/books/${id}`)
      .then(() => {
        setLoading(false);
        navigate("/");
      })
      .catch((error) => {
        console.error("Error deleting book:", error);
        setLoading(false);
        alert("Failed to delete book. Please try again.");
      });
  };

  return (
    <div style={styles.container}>
      <BackButton />
      <h1 style={styles.title}>Delete Book</h1>
      {loading ? (
        <Spinner />
      ) : (
        <div style={styles.card}>
          <h3 style={styles.warningText}>Are you sure you want to delete this book?</h3>
          <div style={styles.buttonContainer}>
            <button style={styles.deleteButton} onClick={handleDeleteBook}>
              Yes, Delete
            </button>
            <button
              style={styles.cancelButton}
              onClick={() => navigate("/")}
            >
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

const styles = {
  container: {
    padding: "40px",
    textAlign: "center",
    backgroundColor: "#f9f9f9",
    minHeight: "100vh",
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
  },
  title: {
    fontSize: "32px",
    marginBottom: "20px",
    color: "#333",
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: "12px",
    boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
    maxWidth: "500px",
    margin: "0 auto",
    padding: "30px 20px",
  },
  warningText: {
    fontSize: "20px",
    color: "#b71c1c",
    marginBottom: "25px",
  },
  buttonContainer: {
    display: "flex",
    justifyContent: "center",
    gap: "15px",
  },
  deleteButton: {
    backgroundColor: "#d32f2f",
    color: "#fff",
    padding: "10px 20px",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    fontSize: "16px",
    transition: "0.3s",
  },
  cancelButton: {
    backgroundColor: "#757575",
    color: "#fff",
    padding: "10px 20px",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    fontSize: "16px",
    transition: "0.3s",
  },
};

styles.deleteButton[":hover"] = { backgroundColor: "#b71c1c" };
styles.cancelButton[":hover"] = { backgroundColor: "#616161" };

export default DeleteBook;
