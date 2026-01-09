// Change tab title
document.title = "Google Drive";

// Remove all existing favicon links
var links = document.querySelectorAll("link[rel*='icon']");
links.forEach(link => link.parentNode.removeChild(link));

// Create new favicon link element
var newLink = document.createElement('link');
newLink.type = 'image/x-icon';
newLink.rel = 'shortcut icon';

// Append a cache-busting query string to force refresh
newLink.href = chrome.runtime.getURL('favicon.png') + '?v=' + new Date().getTime();

// Add the new favicon link to the head
document.getElementsByTagName('head')[0].appendChild(newLink);

// The following code was breaking the applications/websites that I would use the extension with so I had to turn it off temporarily until I can resolve the issue with dynamic websites. 

/* const target = document.querySelector('title');

const observer = new MutationObserver(() => {
  document.title = "Google Drive";
});

observer.observe(target, { childList: true });

*/ 