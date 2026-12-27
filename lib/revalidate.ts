import "server-only";
import { revalidatePath, revalidateTag } from "next/cache";
import { POSTS_TAG } from "./blog";

/** 글이나 카테고리를 고친 뒤 공개 페이지를 바로 새로 고쳐요. */
export function revalidatePosts() {
  revalidateTag(POSTS_TAG, { expire: 0 });
  revalidatePath("/sitemap.xml");
  revalidatePath("/rss.xml");
}
