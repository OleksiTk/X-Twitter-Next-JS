"use server";

export async function postTweets(formData: FormData) {
  const content = formData.get("content");
  console.log(content);
}
