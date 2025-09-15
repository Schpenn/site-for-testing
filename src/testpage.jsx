import { Button } from "@digdir/designsystemet-react";
import { Checkbox } from "@digdir/designsystemet-react";
import { Radio } from "@digdir/designsystemet-react";
import { Switch } from "@digdir/designsystemet-react";
import { Input, Textfield } from "@digdir/designsystemet-react";
import { useState } from "react";

import "./testpage.css"; // Importing the CSS file for the About page

function Testpage() {
  const [entries, setEntries] = useState([]);
  const [author, setAuthor] = useState("");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const handleSave = () => {
    if (author && title && description) {
      const entry = {
        author,
        title,
        description,
        currentTime: new Date().toLocaleString(),
      };
      setEntries([...entries, entry]);
      setAuthor("");
      setTitle("");
      setDescription("");
    } else {
      alert(
        "You're supposed to click me after filling out all the input fields"
      );
    }
  };

  return (
    <div>
      <h1>Test Page</h1>
      <p>This is a new page!</p>
      <div className="columns">
        <div className="column">
          <h2>Checkboxes</h2>
          <Checkbox
            label="Check me!"
            value="checkbox1"
            data-color="neutral"
          ></Checkbox>
          <Checkbox
            label="Check me too!"
            value="checkbox2"
            data-color="danger"
          ></Checkbox>
          <h2>Radio Buttons</h2>
          <Radio
            label="Option 1"
            value="option1"
            name="radioGroup"
            data-color="neutral"
          ></Radio>
          <Radio
            label="Option 2"
            value="option2"
            name="radioGroup"
            data-color="success"
          ></Radio>
          <h2>Switches</h2>
          <Switch label="Toggle me!"></Switch>
          <Switch label="Toggle me too!" data-color="brand1"></Switch>
        </div>
        <div className="column">
          <h2>Input fields</h2>
          <Textfield
            label="Write your name"
            id="author"
            value={author}
            onChange={(e) => setAuthor(e.target.value)}
          />
          <br />
          <Input
            placeholder="Placeholder title"
            id="title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            data-color="neutral"
          />
          <br />
          <br />
          <Textfield
            placeholder="Max 20 characters"
            id="description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            counter={20}
          />
        </div>
        <div className="column">
          <h2>Entries</h2>
          <div className="entries">
            {entries.length === 0 ? <p>No entries yet</p> : null}
            {entries.map((entry, index) => (
              <div key={index}>
                <h3>{entry.title}</h3>
                <p>By: {entry.author}</p>
                <p>{entry.description}</p>
                -----------{entry.currentTime}---------------
              </div>
            ))}
          </div>
        </div>
      </div>
      <div style={{ justifyContent: "center", display: "flex" }}>
        <Button variant="primary" data-color="neutral" onClick={handleSave}>
          I am a button
        </Button>
      </div>
    </div>
  );
}
export default Testpage;
