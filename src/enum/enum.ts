export const API_URL = {
    USERS: '/users',
    USER_BY_ID: '/:id',
    CREATE_USER: '/user',
}
export const STATUS_CODE = {
    SUCCESS: 200,
    CREATED: 201,
    NO_CONTENT: 204,
    BAD_REQUEST: 400,
    NOT_FOUND: 404,
    INTERNAL_SERVER_ERROR: 500,
}
export const MESSAGES = {
    USER_NOT_FOUND: 'User not found',
    ERROR_FETCHING_USERS: 'Error fetching users',
    ERROR_CREATING_USER: 'Error creating user',
    ERROR_UPDATING_USER: 'Error updating user',
    ERROR_DELETING_USER: 'Error deleting user',
    USER_DELETED: 'User deleted successfully',
}
