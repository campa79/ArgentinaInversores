import { ConnectorConfig, DataConnect, QueryRef, QueryPromise, MutationRef, MutationPromise } from 'firebase/data-connect';

export const connectorConfig: ConnectorConfig;

export type TimestampString = string;
export type UUIDString = string;
export type Int64String = string;
export type DateString = string;




export interface Comment_Key {
  id: UUIDString;
  __typename?: 'Comment_Key';
}

export interface CreateNewPostData {
  post_insert: Post_Key;
}

export interface CreateNewPostVariables {
  title: string;
  content: string;
  isPublic?: boolean | null;
  tags?: string[] | null;
}

export interface FollowTopicData {
  topicFollow_insert: TopicFollow_Key;
}

export interface FollowTopicVariables {
  topicId: UUIDString;
}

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

export interface Post_Key {
  id: UUIDString;
  __typename?: 'Post_Key';
}

export interface TopicFollow_Key {
  followerId: UUIDString;
  followedTopicId: UUIDString;
  __typename?: 'TopicFollow_Key';
}

export interface Topic_Key {
  id: UUIDString;
  __typename?: 'Topic_Key';
}

export interface UserFollow_Key {
  followerId: UUIDString;
  followedUserId: UUIDString;
  __typename?: 'UserFollow_Key';
}

export interface User_Key {
  id: UUIDString;
  __typename?: 'User_Key';
}

interface ListAllPostsRef {
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<ListAllPostsData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): QueryRef<ListAllPostsData, undefined>;
  operationName: string;
}
export const listAllPostsRef: ListAllPostsRef;

export function listAllPosts(): QueryPromise<ListAllPostsData, undefined>;
export function listAllPosts(dc: DataConnect): QueryPromise<ListAllPostsData, undefined>;

interface GetMyProfileRef {
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<GetMyProfileData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): QueryRef<GetMyProfileData, undefined>;
  operationName: string;
}
export const getMyProfileRef: GetMyProfileRef;

export function getMyProfile(): QueryPromise<GetMyProfileData, undefined>;
export function getMyProfile(dc: DataConnect): QueryPromise<GetMyProfileData, undefined>;

interface CreateNewPostRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateNewPostVariables): MutationRef<CreateNewPostData, CreateNewPostVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: CreateNewPostVariables): MutationRef<CreateNewPostData, CreateNewPostVariables>;
  operationName: string;
}
export const createNewPostRef: CreateNewPostRef;

export function createNewPost(vars: CreateNewPostVariables): MutationPromise<CreateNewPostData, CreateNewPostVariables>;
export function createNewPost(dc: DataConnect, vars: CreateNewPostVariables): MutationPromise<CreateNewPostData, CreateNewPostVariables>;

interface FollowTopicRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: FollowTopicVariables): MutationRef<FollowTopicData, FollowTopicVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: FollowTopicVariables): MutationRef<FollowTopicData, FollowTopicVariables>;
  operationName: string;
}
export const followTopicRef: FollowTopicRef;

export function followTopic(vars: FollowTopicVariables): MutationPromise<FollowTopicData, FollowTopicVariables>;
export function followTopic(dc: DataConnect, vars: FollowTopicVariables): MutationPromise<FollowTopicData, FollowTopicVariables>;

