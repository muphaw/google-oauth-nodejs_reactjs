import express from "express"
import passport  from "../config/passport.js"

const router = express.Router()

router.get('/google',
  passport.authenticate('google', {
    scope: ['profile', 'email'],
    prompt: 'select_account'  // This forces the account chooser popup
  })
);

router.get('/google/callback',
  passport.authenticate('google',{
    failureRedirect : '/auth/failure',
    successRedirect : process.env.CLIENT_URL,
    session : true
  })
)


router.get('/logout', (req, res, next) => {
  req.logout(err => {
    if (err) return next(err);
    res.redirect(process.env.CLIENT_URL);
  });
});

router.get('/current_user', (req, res) => {
  if (!req.user) return res.json(null);
  res.json(req.user);
});

router.get('/failure', (req, res) => {
  res.send('Failed to authenticate.');
});

export default router