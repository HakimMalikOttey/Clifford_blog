import { Divider } from "./components/divider/divider";
import { PageNumber } from "./components/pageNumber/pageNumber";
import PostCard from "./components/postcard/postcard";
import { Sort } from "./components/sort/sort";
export default function Home() {
  return (
    <div className="mainPage">
      <div className="sort">
        <Sort />
      </div>
      <div className="content">
        <div className="cards">
          <PostCard />
          <PostCard />
          <PostCard />
          <PostCard />
          <PostCard />
          <PostCard />
          <PostCard />
          <PostCard />
          <PostCard />
          <PostCard />
        </div>
        <PageNumber />
      </div>
    </div>
  );
  // return (
  //   <div className="post-display">
  //     <div className="mainContent">
  //         <form>
  //           <div className="sortSearch">
  //         <label htmlFor="searchPosts">Search Posts</label>
  //       <input type="text" id="searchPosts" name="searchPosts" placeholder="Title or text..." />
  //           </div>
  //         <div>
  //                   <label htmlFor="Sort By">Sort By</label>
  //       <select name="sort" id="sort">
  //         <option value="newest">Newest</option>
  //         <option value="oldest">Oldest</option>
  //         <option value="mostliked">Most Liked</option>
  //         <option value="A-Z">A-Z</option>
  //       </select>
  //         </div>
  //     </form>
  //     <PostCard/>
  //     <PostCard/>
  //     </div>

  //     <div className={classNames("centerAlign","navButtons")}>
  //       <button type="button">
  //         <div>
  //           <p>Prev</p>
  //         </div>
  //         </button>
  //               <button type="button">
  //         <div>
  //           <p>1</p>
  //         </div>
  //         </button>
  //                 <button type="button">
  //         <div>
  //           <p>2</p>
  //         </div>
  //         </button>
  //                 <button type="button">
  //         <div>
  //           <p>Next</p>
  //         </div>
  //         </button>
  //     </div>
  //   </div>
  // );
}
