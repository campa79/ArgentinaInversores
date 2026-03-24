import { ListAllPostsData, GetMyProfileData, CreateNewPostData, CreateNewPostVariables, FollowTopicData, FollowTopicVariables } from '../';
import { UseDataConnectQueryResult, useDataConnectQueryOptions, UseDataConnectMutationResult, useDataConnectMutationOptions} from '@tanstack-query-firebase/react/data-connect';
import { UseQueryResult, UseMutationResult} from '@tanstack/react-query';
import { DataConnect } from 'firebase/data-connect';
import { FirebaseError } from 'firebase/app';


export function useListAllPosts(options?: useDataConnectQueryOptions<ListAllPostsData>): UseDataConnectQueryResult<ListAllPostsData, undefined>;
export function useListAllPosts(dc: DataConnect, options?: useDataConnectQueryOptions<ListAllPostsData>): UseDataConnectQueryResult<ListAllPostsData, undefined>;

export function useGetMyProfile(options?: useDataConnectQueryOptions<GetMyProfileData>): UseDataConnectQueryResult<GetMyProfileData, undefined>;
export function useGetMyProfile(dc: DataConnect, options?: useDataConnectQueryOptions<GetMyProfileData>): UseDataConnectQueryResult<GetMyProfileData, undefined>;

export function useCreateNewPost(options?: useDataConnectMutationOptions<CreateNewPostData, FirebaseError, CreateNewPostVariables>): UseDataConnectMutationResult<CreateNewPostData, CreateNewPostVariables>;
export function useCreateNewPost(dc: DataConnect, options?: useDataConnectMutationOptions<CreateNewPostData, FirebaseError, CreateNewPostVariables>): UseDataConnectMutationResult<CreateNewPostData, CreateNewPostVariables>;

export function useFollowTopic(options?: useDataConnectMutationOptions<FollowTopicData, FirebaseError, FollowTopicVariables>): UseDataConnectMutationResult<FollowTopicData, FollowTopicVariables>;
export function useFollowTopic(dc: DataConnect, options?: useDataConnectMutationOptions<FollowTopicData, FirebaseError, FollowTopicVariables>): UseDataConnectMutationResult<FollowTopicData, FollowTopicVariables>;
