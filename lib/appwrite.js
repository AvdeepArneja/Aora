import { Account, Avatars, Client, Databases, ID, Permission, Query, Role, Storage } from 'react-native-appwrite';

export const appwritConfig = {
 
    endpoint: "https://cloud.appwrite.io/v1",
    platform: "com.MB.aora",
    project: "6984383400326cfde594",
    databaseId:"69843b41000d3735cf86",
    usersTableId: "users",
    videosTableId: "videos",
    storageId: "69845512001bc45b41da",
    bookmarksTableId: "bookmarks"
   
}

// Init your React Native SDK
const client = new Client();

client
    .setEndpoint(appwritConfig.endpoint) // Your Appwrite Endpoint
    .setProject(appwritConfig.project) // Your project ID
    .setPlatform(appwritConfig.platform) // Your application ID or bundle ID.
;


const account = new Account(client);

const storage = new Storage(client);
const avatars = new Avatars(client);

const databases = new Databases(client);

export const createUser = async (email, password, username) => {

    try {

        const newAccount = await account.create(
            ID.unique(),
            email,
            password,
            username
        );
        if(!newAccount) throw new Error("Failed to create account");
        console.log("Account Created Successfully", newAccount);
        const avatarUrl =`https://ui-avatars.com/api/?name=${encodeURIComponent(username)}&background=0D8ABC&color=fff&size=128&format=png`


        await signIn(email,password);

        const newUser = await databases.createDocument(
            appwritConfig.databaseId,
            appwritConfig.usersTableId,
            ID.unique(),
            {
                accountId: newAccount.$id,
                email: email,
                username: username,
                avatar: avatarUrl,
            },
        )

        console.log("User Document Created Successfully",newUser)
            return newUser;

    } catch (error) {

        throw new Error(error);
        
    }

};

export const signIn = async (email,password) => {
    try {

        const session = await account.createEmailPasswordSession(email,password);
        if(!session) throw new Error("Failed to create session");
        console.log("Session Created Successfully", session);
        return session;
         
    } catch (error) {
        throw new Error(error);
    }
}


// export const getCurrUser = async () => {
  
//     try {

//         const user = await account.get();
//         if(!user) throw new Error("No user found");
//         console.log("Current User", user);
//         const currentUser = databases.listDocuments(
//            appwritConfig.databaseId,
//            appwritConfig.usersTableId,
//            [Query.equal("accountId", [user.$id])]
//         )

//         if(!currentUser) throw new Error("Failed to fetch current user");
//         return currentUser.documents[0];
        
//     } catch (error) {
//         console.log("Error fetching current user", error);
//     }

// }
export const getCurrUser = async () => {
  try {
    const user = await account.get();

    if (!user) throw new Error("No user found");

    console.log("Current User", user);

    const currentUser = await databases.listDocuments(
      appwritConfig.databaseId,
      appwritConfig.usersTableId,
      [Query.equal("accountId", user.$id)]
    );

    if (!currentUser.documents.length)
      throw new Error("User document not found");

    return currentUser.documents[0];

  } catch (error) {
    console.log("Inside getCurrUser");
    console.log("Error fetching current user", error);
    return null;
  }
};

export const fetchPosts = async () => {

    try {

        const posts = await databases.listDocuments(
            appwritConfig.databaseId,
            appwritConfig.videosTableId
        )

        return posts.documents;
        
    } catch (error) {
        throw new Error(error)
    }
}

export const fetchLatestPosts = async () => {

    try {

        const posts = await databases.listDocuments(
            appwritConfig.databaseId,
            appwritConfig.videosTableId,
            [Query.orderDesc('$createdAt',Query.limit(7))]
        )

        return posts.documents;
        
    } catch (error) {
        throw new Error(error)
    }
}

export async function searchPosts(query) {
  try {
    const posts = await databases.listDocuments(
      appwritConfig.databaseId,
      appwritConfig.videosTableId,
      [Query.search("title", query)]
    );

    if (!posts) throw new Error("Something went wrong");

    return posts.documents;
  } catch (error) {
    throw new Error(error);
  }
}

export async function getUserPosts(userId) {
  try {
    const posts = await databases.listDocuments(
      appwritConfig.databaseId,
      appwritConfig.videosTableId,
      [Query.equal("creator", userId)]
    );

    return posts.documents;
  } catch (error) {
    throw new Error(error);
  }
}

export async function signOut() {
  try {
    const session = await account.deleteSession("current");

    return session;
  } catch (error) {
    throw new Error(error);
  }
}

export async function createVideoPost(form) {
  try {
    const [thumbnailUrl, videoUrl] = await Promise.all([
      uploadFile(form.thumbnail, "image"),
      uploadFile(form.video, "video"),
    ]);

    const newPost = await databases.createDocument(
      appwritConfig.databaseId,
      appwritConfig.videosTableId,
      ID.unique(),
      {
        title: form.title,
        thumbnail: thumbnailUrl,
        video: videoUrl,
        prompt: form.prompt,
        creator: form.userId,
      }
    );

    return newPost;
  } catch (error) {
    throw new Error(error);
  }
}
export async function uploadFile(file, type) {
  if (!file) return;

  const { mimeType, ...rest } = file;
  const asset = { type: mimeType, ...rest };
 
  try {
    const uploadedFile = await storage.createFile(
      appwritConfig.storageId,
      ID.unique(),
      asset
    );

    const fileUrl = await getFilePreview(uploadedFile.$id, type);
    return fileUrl;
  } catch (error) {
    throw new Error(error);
  }
}

export async function getFilePreview(fileId, type) {
  let fileUrl;

  try {
    if (type === "video") {
      fileUrl = storage.getFileView(appwritConfig.storageId, fileId);
    } else if (type === "image") {
      fileUrl = storage.getFilePreview(
        appwritConfig.storageId,
        fileId,
        2000,
        2000,
        "top",
        100
      );
    } else {
      throw new Error("Invalid file type");
    }

    if (!fileUrl) throw Error;

    return fileUrl;
  } catch (error) {
    throw new Error(error);
  }
}

export const getBookmarksByUser = async (userId) => {
  const result = await databases.listDocuments(
    appwritConfig.databaseId,
    appwritConfig.bookmarksTableId,
    [Query.equal("userId", userId)]
  );

  console.log("result inside getBookmarks", result);
  return result;
};


export const fetchPostsByIds = (ids) =>
  databases.listDocuments(
    appwritConfig.databaseId,
    appwritConfig.videosTableId,
    [Query.equal("$id", ids) ]
  );

export const addBookmark = async(userId,videoId) => {
    const result = await databases.createDocument(
        appwritConfig.databaseId,
        appwritConfig.bookmarksTableId,
        ID.unique(),
        {userId,videoId},
    )
    return result;
}

export const removeBookmark = async(bookmarkId) => {
    return await databases.deleteDocument(
        appwritConfig.databaseId,
        appwritConfig.bookmarksTableId,
        bookmarkId
    )
}

export const getBookMarkForVideo = async(userId,videoId) => {
    const result = databases.listDocuments(
        appwritConfig.databaseId,
        appwritConfig.bookmarksTableId,
        [Query.equal("userId",userId),
        Query.equal("videoId",videoId)
        ]
    )

    return (await result).documents[0] || null
}