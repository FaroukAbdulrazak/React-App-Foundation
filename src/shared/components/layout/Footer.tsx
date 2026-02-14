import FavoriteIcon from '@mui/icons-material/Favorite';
export const Footer = () => (
  <footer className="bg-gray-100 text-center p-4 mt-auto">
    © {new Date().getFullYear()} React App Foundation. All rights reserved.
    <br />
    Made with <FavoriteIcon fontSize='small' className='text-red-500' /> By <a className='text-blue-500' href="https://www.linkedin.com/in/faroukabdulrazak" target="_blank">Farouk Abdulrazak</a>
  </footer>
);
