// import * as model from "/js/model.js";
// import { getData } from "./model.js";

// // getData()

import dataJson from "../data.json";

async function getData() {
  try {
    const res = await fetch(dataJson);

    if (!res.ok) {
      const text = await res.text(); // read it as text to see what came back
      console.error("Server returned:", text);
      throw new Error(`HTTP error! status: ${res.status}`);
    }

  } catch (err) {
    console.error(err);
  }
}

getData();
