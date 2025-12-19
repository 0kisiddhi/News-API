import React, { useState } from "react";
import styles from "../App.module.css";
import { FaSearch } from "react-icons/fa";
import { GiHamburgerMenu } from "react-icons/gi";

const Header = ({ onSearch }) => {
  const [openmenu, setmenu] = useState(false);
  const [showsearch, setshowSearch] = useState(false);
  const [searchtext, setSearch] = useState("");

  //hamburger toggle
  const handleMenubutton = () => {
    setmenu(!openmenu);
  };

  //search button toggle
  const showSearchbutton = () => {
    setshowSearch(!showsearch);
  };

  //search onchange value
  const searchOnChange = (e) => {
    setSearch(e.target.value);
    onSearch(e.target.value);
  };

  return (
    <div className={styles.container}>
      <div className={styles.logo}>
        <h1>EcoNews </h1>
      </div>
      <header className={styles.header}>
        <nav className={`${styles.mainnav} ${openmenu ? styles.show : ""}`}>
          <button onClick={() => onSearch("business")}>Business </button>
          <button onClick={() => onSearch("politics")}>Politics </button>
          <button onClick={() => onSearch("Sports")}>Sports</button>
          <button onClick={() => onSearch("health issues")}>Health </button>
        </nav>
        <div className={styles.hammenu}>
          <button onClick={handleMenubutton}>
            <GiHamburgerMenu />
          </button>
        </div>
        <div>
          <button onClick={showSearchbutton}>
            <FaSearch />
          </button>

          {showsearch && (
            <input
              type="text"
              placeholder="search news.."
              value={searchtext}
              onChange={searchOnChange}
              className={styles.onSearch}
            />
          )}
        </div>
      </header>
    </div>
  );
};

export default Header;
