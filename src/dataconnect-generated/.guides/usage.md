# Basic Usage

Always prioritize using a supported framework over using the generated SDK
directly. Supported frameworks simplify the developer experience and help ensure
best practices are followed.




### React
For each operation, there is a wrapper hook that can be used to call the operation.

Here are all of the hooks that get generated:
```ts
import { useListAllPosts, useGetMyProfile, useCreateNewPost, useFollowTopic } from '@dataconnect/generated/react';
// The types of these hooks are available in react/index.d.ts

const { data, isPending, isSuccess, isError, error } = useListAllPosts();

const { data, isPending, isSuccess, isError, error } = useGetMyProfile();

const { data, isPending, isSuccess, isError, error } = useCreateNewPost(createNewPostVars);

const { data, isPending, isSuccess, isError, error } = useFollowTopic(followTopicVars);

```

Here's an example from a different generated SDK:

```ts
import { useListAllMovies } from '@dataconnect/generated/react';

function MyComponent() {
  const { isLoading, data, error } = useListAllMovies();
  if(isLoading) {
    return <div>Loading...</div>
  }
  if(error) {
    return <div> An Error Occurred: {error} </div>
  }
}

// App.tsx
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import MyComponent from './my-component';

function App() {
  const queryClient = new QueryClient();
  return <QueryClientProvider client={queryClient}>
    <MyComponent />
  </QueryClientProvider>
}
```



## Advanced Usage
If a user is not using a supported framework, they can use the generated SDK directly.

Here's an example of how to use it with the first 5 operations:

```js
import { listAllPosts, getMyProfile, createNewPost, followTopic } from '@dataconnect/generated';


// Operation ListAllPosts: 
const { data } = await ListAllPosts(dataConnect);

// Operation GetMyProfile: 
const { data } = await GetMyProfile(dataConnect);

// Operation CreateNewPost:  For variables, look at type CreateNewPostVars in ../index.d.ts
const { data } = await CreateNewPost(dataConnect, createNewPostVars);

// Operation FollowTopic:  For variables, look at type FollowTopicVars in ../index.d.ts
const { data } = await FollowTopic(dataConnect, followTopicVars);


```