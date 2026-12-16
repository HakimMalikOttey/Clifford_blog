import React from "react";
import styles from "./sort.module.css";
import { Icon } from "@iconify/react";
export const Sort = () => {
  return (
    <div>
      <form className={styles.query}>
        <div className={styles.searchPost}>
          <label htmlFor="searchPosts">Search Posts</label>
          <div className={styles.searchBox}>
            <Icon icon="lucide:search" className={styles.searchIcon}></Icon>
            <input
              type="text"
              id="searchPosts"
              name="searchPosts"
              placeholder="Title or text..."
            />
            <Icon icon="lucide:x" className={styles.searchIcon}></Icon>
          </div>
        </div>
        <div className={styles.sortPost}>
          <label htmlFor="Sort By">Sort By</label>
          <div className={styles.sortDropdown}>
            <select name="sort" id="sort">
              <option value="newest">Newest</option>
              <option value="oldest">Oldest</option>
              <option value="mostliked">Most Liked</option>
              <option value="A-Z">A-Z</option>
            </select>
          </div>
        </div>
      </form>
    </div>
  );
};
