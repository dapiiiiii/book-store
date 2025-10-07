import React, { useEffect, useState } from "react";
import axios from "axios";
import BackButton from "../Components/BackButton.jsx";
import { useNavigate, useParams } from "react-router-dom"; // ✅ added useParams
import Spinner from "../Components/Spinner.jsx";

const EditBook = () => {
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [publishYear, setPublishYear] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { id } = useParams();

  useEffect(() => {
    setLoading(true);
    axios
      .get(`http://localhost:5000/books/${id}`)
      .then((response) => {
        setTitle(response.data.title); // ✅ uncommented, needed
        setAuthor(response.data.author);
        setPublishYear(response.data.publishYear);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error fetching book data:", error);
        setLoading(false);
      });
  }, [id]); // ✅ added dependency

  const handleEditBook = () => {
    const data = {
      title,
      author,
      publishYear,
    };
    setLoading(true);
    axios
      .put(`http://localhost:5000/books/${id}`, data) // ✅ fixed template literal
      .then((response) => {
        setLoading(false);
        navigate("/");
      })
      .catch((error) => {
        console.error("Error saving book:", error);
        setLoading(false);
        alert("Failed to save book. Please try again.");
      });
  };

  return (
    <div className="p-4">
      <BackButton />
      <h1 className="text-3xl my-4">Edit Book</h1>
      {loading ? <Spinner /> : ""}
      <div className="flex flex-col max-w-md bg-white p-6 rounded-lg shadow-md border-sky-200 border-4 rounded-xl w-[600px] mx-auto">
        <div className="my-4">
          <label className="block text-gray-700 font-bold mb-2" htmlFor="title">
            Title
          </label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div className="my-4">
          <label className="block text-gray-700 font-bold mb-2" htmlFor="author">
            Author
          </label>
          <input
            type="text"
            value={author}
            onChange={(e) => setAuthor(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div className="my-4">
          <label
            className="block text-gray-700 font-bold mb-2"
            htmlFor="publishYear"
          >
            Publish Year
          </label>
          <input
            type="number"
            value={publishYear}
            onChange={(e) => setPublishYear(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <button
          className="bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600 transition-colors"
          onClick={handleEditBook} // ✅ fixed function name
        >
          Edit Book
        </button>
      </div>
    </div>
  );
};

export default EditBook;
