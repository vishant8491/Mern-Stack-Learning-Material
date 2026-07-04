import React from "react";
import { useEffect } from "react";
import InfiniteScroll from "react-infinite-scroll-component";
import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import NewsItem from "../Components/NewsItem";

export default function HomePage() {
    let [page, setPage] = useState(1)
  let [articles, setArticles] = useState([]);
  let [totalResults, setTotalResults] = useState(0);

  let [q, setQ] = useState("All");
  let [language, setLanguage] = useState("hi");
  let [searchParams] = useSearchParams();



  let fetchData = async ()=> {
    const nextPage = page + 1; 
    setPage(nextPage);
    let response = await fetch(
      `https://newsapi.org/v2/everything?q=${q}&sortBy=publishedAt&language=${language}&page=${page}&pageSize=24&apiKey=d2550ab4bdee420f82795b86b2f9119f`,
    );
    let data = await response.json(); // Yahan 'await' miss ho sakta tha ya variable mismatch

    if (data.status === "ok") {
      setArticles(articles.concat(data.articles));
    }
  }


  useEffect(() => {
    let q = searchParams?.get("q") ?? "All";
    let language = searchParams?.get("language") ?? "hi";

    setQ(q);
    setLanguage(language);
    setPage(1);

    getAPIData(q, language);
  }, [searchParams]);

  async function getAPIData(q, language) {
    let response = await fetch(
      `https://newsapi.org/v2/everything?q=${q}&sortBy=publishedAt&language=${language}&page=1&pageSize=24&apiKey=d2550ab4bdee420f82795b86b2f9119f`,
    );
    let data = await response.json(); // Yahan 'await' miss ho sakta tha ya variable mismatch

    if (data.status === "ok") {
      setArticles(data.articles);
      setTotalResults(data.totalResults);
    }
  }

  return (
    <div className="container-fluid my-3">
      <h5 className="text-center mb-4 text-capitalize">{q} News Articles</h5>
      <InfiniteScroll
        dataLength={articles.length} //This is important field to render the next data
        next={fetchData}
        hasMore={articles.length<totalResults}
        loader={<h4>Loading...</h4>}
      >
        <div className="row">
          {articles &&
            articles.map((item, index) => {
              return (
                <NewsItem
                  key={index}
                  source={item.source.name}
                  title={item.title}
                  description={item.description}
                  url={item.url}
                  pic={item.urlToImage}
                  date={item.publishedAt}
                />
              );
            })}
        </div>
      </InfiniteScroll>
    </div>
  );
}
