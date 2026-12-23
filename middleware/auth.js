function authCheck(request, response, next){
     request.user = "Guest";
     next();
}

export default authCheck;
