# Generated TypeScript README
This README will guide you through the process of using the generated JavaScript SDK package for the connector `example`. It will also provide examples on how to use your generated SDK to call your Data Connect queries and mutations.

**If you're looking for the `React README`, you can find it at [`dataconnect-generated/react/README.md`](./react/README.md)**

***NOTE:** This README is generated alongside the generated SDK. If you make changes to this file, they will be overwritten when the SDK is regenerated.*

# Table of Contents
- [**Overview**](#generated-javascript-readme)
- [**Accessing the connector**](#accessing-the-connector)
  - [*Connecting to the local Emulator*](#connecting-to-the-local-emulator)
- [**Queries**](#queries)
  - [*ListAllPosts*](#listallposts)
  - [*GetMyProfile*](#getmyprofile)
- [**Mutations**](#mutations)
  - [*CreateNewPost*](#createnewpost)
  - [*FollowTopic*](#followtopic)

# Accessing the connector
A connector is a collection of Queries and Mutations. One SDK is generated for each connector - this SDK is generated for the connector `example`. You can find more information about connectors in the [Data Connect documentation](https://firebase.google.com/docs/data-connect#how-does).

You can use this generated SDK by importing from the package `@dataconnect/generated` as shown below. Both CommonJS and ESM imports are supported.

You can also follow the instructions from the [Data Connect documentation](https://firebase.google.com/docs/data-connect/web-sdk#set-client).

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig } from '@dataconnect/generated';

const dataConnect = getDataConnect(connectorConfig);
```

## Connecting to the local Emulator
By default, the connector will connect to the production service.

To connect to the emulator, you can use the following code.
You can also follow the emulator instructions from the [Data Connect documentation](https://firebase.google.com/docs/data-connect/web-sdk#instrument-clients).

```typescript
import { connectDataConnectEmulator, getDataConnect } from 'firebase/data-connect';
import { connectorConfig } from '@dataconnect/generated';

const dataConnect = getDataConnect(connectorConfig);
connectDataConnectEmulator(dataConnect, 'localhost', 9399);
```

After it's initialized, you can call your Data Connect [queries](#queries) and [mutations](#mutations) from your generated SDK.

# Queries

There are two ways to execute a Data Connect Query using the generated Web SDK:
- Using a Query Reference function, which returns a `QueryRef`
  - The `QueryRef` can be used as an argument to `executeQuery()`, which will execute the Query and return a `QueryPromise`
- Using an action shortcut function, which returns a `QueryPromise`
  - Calling the action shortcut function will execute the Query and return a `QueryPromise`

The following is true for both the action shortcut function and the `QueryRef` function:
- The `QueryPromise` returned will resolve to the result of the Query once it has finished executing
- If the Query accepts arguments, both the action shortcut function and the `QueryRef` function accept a single argument: an object that contains all the required variables (and the optional variables) for the Query
- Both functions can be called with or without passing in a `DataConnect` instance as an argument. If no `DataConnect` argument is passed in, then the generated SDK will call `getDataConnect(connectorConfig)` behind the scenes for you.

Below are examples of how to use the `example` connector's generated functions to execute each query. You can also follow the examples from the [Data Connect documentation](https://firebase.google.com/docs/data-connect/web-sdk#using-queries).

## ListAllPosts
You can execute the `ListAllPosts` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
listAllPosts(): QueryPromise<ListAllPostsData, undefined>;

interface ListAllPostsRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<ListAllPostsData, undefined>;
}
export const listAllPostsRef: ListAllPostsRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
listAllPosts(dc: DataConnect): QueryPromise<ListAllPostsData, undefined>;

interface ListAllPostsRef {
  ...
  (dc: DataConnect): QueryRef<ListAllPostsData, undefined>;
}
export const listAllPostsRef: ListAllPostsRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the listAllPostsRef:
```typescript
const name = listAllPostsRef.operationName;
console.log(name);
```

### Variables
The `ListAllPosts` query has no variables.
### Return Type
Recall that executing the `ListAllPosts` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `ListAllPostsData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface ListAllPostsData {
  posts: ({
    id: UUIDString;
    title: string;
    content: string;
    createdAt: TimestampString;
    isPublic?: boolean | null;
    tags?: string[] | null;
    author?: {
      id: UUIDString;
      username: string;
      displayName?: string | null;
      profilePictureUrl?: string | null;
    } & User_Key;
  } & Post_Key)[];
}
```
### Using `ListAllPosts`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, listAllPosts } from '@dataconnect/generated';


// Call the `listAllPosts()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await listAllPosts();

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await listAllPosts(dataConnect);

console.log(data.posts);

// Or, you can use the `Promise` API.
listAllPosts().then((response) => {
  const data = response.data;
  console.log(data.posts);
});
```

### Using `ListAllPosts`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, listAllPostsRef } from '@dataconnect/generated';


// Call the `listAllPostsRef()` function to get a reference to the query.
const ref = listAllPostsRef();

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = listAllPostsRef(dataConnect);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.posts);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.posts);
});
```

## GetMyProfile
You can execute the `GetMyProfile` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
getMyProfile(): QueryPromise<GetMyProfileData, undefined>;

interface GetMyProfileRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<GetMyProfileData, undefined>;
}
export const getMyProfileRef: GetMyProfileRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
getMyProfile(dc: DataConnect): QueryPromise<GetMyProfileData, undefined>;

interface GetMyProfileRef {
  ...
  (dc: DataConnect): QueryRef<GetMyProfileData, undefined>;
}
export const getMyProfileRef: GetMyProfileRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the getMyProfileRef:
```typescript
const name = getMyProfileRef.operationName;
console.log(name);
```

### Variables
The `GetMyProfile` query has no variables.
### Return Type
Recall that executing the `GetMyProfile` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `GetMyProfileData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface GetMyProfileData {
  user?: {
    id: UUIDString;
    username: string;
    email: string;
    displayName?: string | null;
    bio?: string | null;
    profilePictureUrl?: string | null;
    investorType?: string | null;
    createdAt: TimestampString;
  } & User_Key;
}
```
### Using `GetMyProfile`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, getMyProfile } from '@dataconnect/generated';


// Call the `getMyProfile()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await getMyProfile();

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await getMyProfile(dataConnect);

console.log(data.user);

// Or, you can use the `Promise` API.
getMyProfile().then((response) => {
  const data = response.data;
  console.log(data.user);
});
```

### Using `GetMyProfile`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, getMyProfileRef } from '@dataconnect/generated';


// Call the `getMyProfileRef()` function to get a reference to the query.
const ref = getMyProfileRef();

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = getMyProfileRef(dataConnect);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.user);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.user);
});
```

# Mutations

There are two ways to execute a Data Connect Mutation using the generated Web SDK:
- Using a Mutation Reference function, which returns a `MutationRef`
  - The `MutationRef` can be used as an argument to `executeMutation()`, which will execute the Mutation and return a `MutationPromise`
- Using an action shortcut function, which returns a `MutationPromise`
  - Calling the action shortcut function will execute the Mutation and return a `MutationPromise`

The following is true for both the action shortcut function and the `MutationRef` function:
- The `MutationPromise` returned will resolve to the result of the Mutation once it has finished executing
- If the Mutation accepts arguments, both the action shortcut function and the `MutationRef` function accept a single argument: an object that contains all the required variables (and the optional variables) for the Mutation
- Both functions can be called with or without passing in a `DataConnect` instance as an argument. If no `DataConnect` argument is passed in, then the generated SDK will call `getDataConnect(connectorConfig)` behind the scenes for you.

Below are examples of how to use the `example` connector's generated functions to execute each mutation. You can also follow the examples from the [Data Connect documentation](https://firebase.google.com/docs/data-connect/web-sdk#using-mutations).

## CreateNewPost
You can execute the `CreateNewPost` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
createNewPost(vars: CreateNewPostVariables): MutationPromise<CreateNewPostData, CreateNewPostVariables>;

interface CreateNewPostRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateNewPostVariables): MutationRef<CreateNewPostData, CreateNewPostVariables>;
}
export const createNewPostRef: CreateNewPostRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
createNewPost(dc: DataConnect, vars: CreateNewPostVariables): MutationPromise<CreateNewPostData, CreateNewPostVariables>;

interface CreateNewPostRef {
  ...
  (dc: DataConnect, vars: CreateNewPostVariables): MutationRef<CreateNewPostData, CreateNewPostVariables>;
}
export const createNewPostRef: CreateNewPostRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the createNewPostRef:
```typescript
const name = createNewPostRef.operationName;
console.log(name);
```

### Variables
The `CreateNewPost` mutation requires an argument of type `CreateNewPostVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface CreateNewPostVariables {
  title: string;
  content: string;
  isPublic?: boolean | null;
  tags?: string[] | null;
}
```
### Return Type
Recall that executing the `CreateNewPost` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `CreateNewPostData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface CreateNewPostData {
  post_insert: Post_Key;
}
```
### Using `CreateNewPost`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, createNewPost, CreateNewPostVariables } from '@dataconnect/generated';

// The `CreateNewPost` mutation requires an argument of type `CreateNewPostVariables`:
const createNewPostVars: CreateNewPostVariables = {
  title: ..., 
  content: ..., 
  isPublic: ..., // optional
  tags: ..., // optional
};

// Call the `createNewPost()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await createNewPost(createNewPostVars);
// Variables can be defined inline as well.
const { data } = await createNewPost({ title: ..., content: ..., isPublic: ..., tags: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await createNewPost(dataConnect, createNewPostVars);

console.log(data.post_insert);

// Or, you can use the `Promise` API.
createNewPost(createNewPostVars).then((response) => {
  const data = response.data;
  console.log(data.post_insert);
});
```

### Using `CreateNewPost`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, createNewPostRef, CreateNewPostVariables } from '@dataconnect/generated';

// The `CreateNewPost` mutation requires an argument of type `CreateNewPostVariables`:
const createNewPostVars: CreateNewPostVariables = {
  title: ..., 
  content: ..., 
  isPublic: ..., // optional
  tags: ..., // optional
};

// Call the `createNewPostRef()` function to get a reference to the mutation.
const ref = createNewPostRef(createNewPostVars);
// Variables can be defined inline as well.
const ref = createNewPostRef({ title: ..., content: ..., isPublic: ..., tags: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = createNewPostRef(dataConnect, createNewPostVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.post_insert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.post_insert);
});
```

## FollowTopic
You can execute the `FollowTopic` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
followTopic(vars: FollowTopicVariables): MutationPromise<FollowTopicData, FollowTopicVariables>;

interface FollowTopicRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: FollowTopicVariables): MutationRef<FollowTopicData, FollowTopicVariables>;
}
export const followTopicRef: FollowTopicRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
followTopic(dc: DataConnect, vars: FollowTopicVariables): MutationPromise<FollowTopicData, FollowTopicVariables>;

interface FollowTopicRef {
  ...
  (dc: DataConnect, vars: FollowTopicVariables): MutationRef<FollowTopicData, FollowTopicVariables>;
}
export const followTopicRef: FollowTopicRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the followTopicRef:
```typescript
const name = followTopicRef.operationName;
console.log(name);
```

### Variables
The `FollowTopic` mutation requires an argument of type `FollowTopicVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface FollowTopicVariables {
  topicId: UUIDString;
}
```
### Return Type
Recall that executing the `FollowTopic` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `FollowTopicData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface FollowTopicData {
  topicFollow_insert: TopicFollow_Key;
}
```
### Using `FollowTopic`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, followTopic, FollowTopicVariables } from '@dataconnect/generated';

// The `FollowTopic` mutation requires an argument of type `FollowTopicVariables`:
const followTopicVars: FollowTopicVariables = {
  topicId: ..., 
};

// Call the `followTopic()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await followTopic(followTopicVars);
// Variables can be defined inline as well.
const { data } = await followTopic({ topicId: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await followTopic(dataConnect, followTopicVars);

console.log(data.topicFollow_insert);

// Or, you can use the `Promise` API.
followTopic(followTopicVars).then((response) => {
  const data = response.data;
  console.log(data.topicFollow_insert);
});
```

### Using `FollowTopic`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, followTopicRef, FollowTopicVariables } from '@dataconnect/generated';

// The `FollowTopic` mutation requires an argument of type `FollowTopicVariables`:
const followTopicVars: FollowTopicVariables = {
  topicId: ..., 
};

// Call the `followTopicRef()` function to get a reference to the mutation.
const ref = followTopicRef(followTopicVars);
// Variables can be defined inline as well.
const ref = followTopicRef({ topicId: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = followTopicRef(dataConnect, followTopicVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.topicFollow_insert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.topicFollow_insert);
});
```

