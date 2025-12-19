import React from "react";
import Header from "./component/Header";
import Newsdashboard from "./component/Newsdashboard";
import styles from "./App.module.css";

const App = () => {
  return (
    <div className={styles.mainContainer}>
      <div>
        <Header />
      </div>

      <div>
        <Newsdashboard />
      </div>
    </div>
  );
};

export default App;
