const { queryRef, executeQuery, mutationRef, executeMutation, validateArgs } = require('firebase/data-connect');

const connectorConfig = {
  connector: 'example',
  service: 'noticiasweb',
  location: 'us-east1'
};
exports.connectorConfig = connectorConfig;

const listAllPostsRef = (dc) => {
  const { dc: dcInstance} = validateArgs(connectorConfig, dc, undefined);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'ListAllPosts');
}
listAllPostsRef.operationName = 'ListAllPosts';
exports.listAllPostsRef = listAllPostsRef;

exports.listAllPosts = function listAllPosts(dc) {
  return executeQuery(listAllPostsRef(dc));
};

const getMyProfileRef = (dc) => {
  const { dc: dcInstance} = validateArgs(connectorConfig, dc, undefined);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'GetMyProfile');
}
getMyProfileRef.operationName = 'GetMyProfile';
exports.getMyProfileRef = getMyProfileRef;

exports.getMyProfile = function getMyProfile(dc) {
  return executeQuery(getMyProfileRef(dc));
};

const createNewPostRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'CreateNewPost', inputVars);
}
createNewPostRef.operationName = 'CreateNewPost';
exports.createNewPostRef = createNewPostRef;

exports.createNewPost = function createNewPost(dcOrVars, vars) {
  return executeMutation(createNewPostRef(dcOrVars, vars));
};

const followTopicRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'FollowTopic', inputVars);
}
followTopicRef.operationName = 'FollowTopic';
exports.followTopicRef = followTopicRef;

exports.followTopic = function followTopic(dcOrVars, vars) {
  return executeMutation(followTopicRef(dcOrVars, vars));
};
