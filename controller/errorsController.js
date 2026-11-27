exports.get404 = (req, res, next) => {
   res.status(404).render('404', { 
      pageTitle: 'Page not found', 
      currentPage: 'Error 404', 
      isLoggedIn : req.session.isLoggedIn, 
      user : req.user,
   });
};