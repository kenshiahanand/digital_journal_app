import { useState, useEffect } from "react";

function App() {
  const [entry, setEntry] = useState("");
  const [journals, setJournals] = useState([]);
  const [editIndex, setEditIndex] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");

  const fetchJournals = async () => {
    const response = await fetch("http://localhost:5000/journal");
    const data = await response.json();
    setJournals(data);
  };

  useEffect(() => {
    fetchJournals();
  }, []);

  const deleteJournal = (indexToDelete) => {
    const updatedJournals = journals.filter(
      (_, index) => index !== indexToDelete
    );
    setJournals(updatedJournals);
  };

  const editJournal = (index) => {
    setEntry(journals[index].journal);
    setEditIndex(index);
  };

  const saveJournal = async () => {
    if (entry.trim() === "") {
      alert("Please write something first!");
      return;
    }

    const response = await fetch("http://localhost:5000/journal", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        journal: entry,
      }),
    });

    const data = await response.json();

    alert(data.message);

    await fetchJournals();

    setEntry("");
    setEditIndex(null);
  };

  const filteredJournals = journals.filter((journal) =>
    journal.journal
      .toLowerCase()
      .includes(searchTerm.toLowerCase())
  );

  return (
    <div
      style={{
        minHeight: "100vh",
        background:
          "linear-gradient(135deg, #74ebd5 0%, #ACB6E5 100%)",
        padding: "30px",
      }}
    >
      <div
        style={{
          maxWidth: "800px",
          margin: "0 auto",
          padding: "30px",
          backgroundColor: "white",
          borderRadius: "15px",
          boxShadow: "0 4px 15px rgba(0,0,0,0.15)",
        }}
      >
        <h1
          style={{
            textAlign: "center",
            color: "#4f46e5",
            marginBottom: "25px",
          }}
        >
          📔 My Digital Journal
        </h1>

        <input
          type="text"
          placeholder="🔍 Search journals..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={{
            width: "100%",
            padding: "12px",
            marginBottom: "20px",
            borderRadius: "8px",
            border: "1px solid #ccc",
            fontSize: "16px",
          }}
        />

        <textarea
          rows="5"
          value={entry}
          placeholder="Write your thoughts here..."
          onChange={(e) => setEntry(e.target.value)}
          style={{
            width: "100%",
            padding: "12px",
            borderRadius: "8px",
            border: "1px solid #ccc",
            fontSize: "16px",
          }}
        />

        <br />
        <br />

        <button
          onClick={saveJournal}
          style={{
            backgroundColor: "#4f46e5",
            color: "white",
            border: "none",
            padding: "12px 20px",
            borderRadius: "8px",
            cursor: "pointer",
            fontSize: "16px",
          }}
        >
          {editIndex !== null ? "Update Journal" : "Save Journal"}
        </button>

        <h2
          style={{
            marginTop: "30px",
            color: "#333",
          }}
        >
          Saved Journals
        </h2>

        <ul
          style={{
            listStyle: "none",
            padding: 0,
          }}
        >
          {filteredJournals.map((journal, index) => (
            <li
              key={index}
              style={{
                backgroundColor: "#f9f9f9",
                padding: "15px",
                borderRadius: "12px",
                boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
                marginBottom: "15px",
              }}
            >
              <strong
                style={{
                  fontSize: "17px",
                }}
              >
                {journal.journal}
              </strong>

              <br />

              <small
                style={{
                  color: "gray",
                }}
              >
                {journal.createdAt
                  ? new Date(
                      journal.createdAt
                    ).toLocaleString()
                  : "No date available"}
              </small>

              <br />
              <br />

              <button
                onClick={() => editJournal(index)}
                style={{
                  backgroundColor: "#10b981",
                  color: "white",
                  border: "none",
                  padding: "8px 15px",
                  borderRadius: "6px",
                  cursor: "pointer",
                }}
              >
                Edit
              </button>

              <button
                onClick={() => deleteJournal(index)}
                style={{
                  backgroundColor: "#ef4444",
                  color: "white",
                  border: "none",
                  padding: "8px 15px",
                  borderRadius: "6px",
                  cursor: "pointer",
                  marginLeft: "10px",
                }}
              >
                Delete
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default App;