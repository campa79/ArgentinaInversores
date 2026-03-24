import { queryRef, executeQuery, mutationRef, executeMutation, validateArgs } from 'firebase/data-connect';

export const connectorConfig = {
  connector: 'example',
  service: 'noticiasweb',
  location: 'us-east1'
};

export const listAllPostsRef = (dc) => {
  const { dc: dcInstance} = validateArgs(connectorConfig, dc, undefined);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'ListAllPosts');
}
listAllPostsRef.operationName = 'ListAllPosts';

export function listAllPosts(dc) {
  return executeQuery(listAllPostsRef(dc));
}

export const getMyProfileRef = (dc) => {
  const { dc: dcInstance} = validateArgs(connectorConfig, dc, undefined);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'GetMyProfile');
}
getMyProfileRef.operationName = 'GetMyProfile';

export function getMyProfile(dc) {
  return executeQuery(getMyProfileRef(dc));
}

export const createNewPostRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'CreateNewPost', inputVars);
}
createNewPostRef.operationName = 'CreateNewPost';

export function createNewPost(dcOrVars, vars) {
  return executeMutation(createNewPostRef(dcOrVars, vars));
}

export const followTopicRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'FollowTopic', inputVars);
}
followTopicRef.operationName = 'FollowTopic';

export function followTopic(dcOrVars, vars) {
  return executeMutation(followTopicRef(dcOrVars, vars));
}

