import React, { useEffect, useState } from "react";
import styles from "../App.module.css";
import Header from "./Header";

const Newsdashboard = () => {
  const [newsdata, setnewsdata] = useState([]);
  const [filtersearch, setfiltersearch] = useState([]);

  //when we don't serach anything this will be deafult data fetch
  const API_KEY = "pub_7fc81f535853417f97845a8db59596ac";
  const getdata = async () => {
    const response = await fetch(
      `https://newsdata.io/api/1/news?apikey=${API_KEY}&country=us`
    );
    const jsondata = await response.json();
    setnewsdata(jsondata.results || []);
    console.log(jsondata.results);
  };
  useEffect(() => {
    getdata();
  }, []);

  //when user try to search new news this function will be call

  const filtersearchfunction = async (text) => {
    if (text.trim() === "") {
      setfiltersearch([]);
      return;
    }
    const filterdata = await fetch(
      `https://newsdata.io/api/1/news?apikey=${API_KEY}&q=${text}`
    );
    const jsondata = await filterdata.json();
    setfiltersearch(jsondata.results || []);
  };

  //shorten the descriptipn
  const shortenText = (text, maxLength) => {
    if (!text) return "";
    return text.length > maxLength
      ? text.substring(0, maxLength) + "..."
      : text;
  };

  //if filterserach click then filtersearch work but until that newsdata will show
  const showdatalist = filtersearch.length > 0 ? filtersearch : newsdata;

  return (
    <div className={styles.cardContainer}>
      <Header onSearch={filtersearchfunction} />
      {showdatalist.map((item, index) => {
        return (
          <div key={index} className={styles.card}>
            <img src={item.image_url}></img>
            <h4>{item.title}</h4>
            <p>{shortenText(item.description, 120)}</p>
            <a href={item.link} target={"_blank"} rel={"noopener noreferrer"}>
              <button>read more..</button>
            </a>
          </div>
        );
      })}
    </div>
  );
};

export default Newsdashboard;
