
export const validateEmail = (email) => {
  const re = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/;
  return re.test(String(email).toLowerCase());
};

export const validatePassword = (password) => {
  return password && password.length >= 6;
};

export const validateNote = ({ title, content }) => {
  const errors = {};
  if (!title || !title.trim()) errors.title = "Title is required";
  else if (title.length > 100) errors.title = "Title cannot exceed 100 characters";
  
  if (!content || !content.trim()) errors.content = "Content is required";
  
  return {
    isValid: Object.keys(errors).length === 0,
    errors
  };
};

export const validateBookmark = ({ url, title }) => {
  const errors = {};
  if (!url || !url.trim()) {
    errors.url = "URL is required";
  } else {
    try {
      new URL(url.startsWith('http') ? url : `https://${url}`);
    } catch (e) {
      errors.url = "Invalid URL format";
    }
  }

  if (title && title.length > 100) {
    errors.title = "Title cannot exceed 100 characters";
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors
  };
};
