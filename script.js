// Welcome message
console.log("Welcome to Shravani's Portfolio! 🚀");

// Update footer year automatically
const year = new Date().getFullYear();

const footer = document.querySelector("footer");

if (footer) {
    footer.innerHTML =
        `<p>© ${year} Shravani Ghode</p>
         <p>Built with ❤️ using HTML, CSS & JavaScript</p>`;
}
