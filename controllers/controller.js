function welcomeMessage(request, response){
    response.send(`<h1>Welcome, ${request.user}!</h1>`);
}


export  default welcomeMessage;
