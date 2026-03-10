import fetch from 'node-fetch';

// Simple readability-like content extractor
function extractContent(html, url) {
  // Remove scripts, styles, and other unwanted elements
  let content = html
    .replace(/<script[^>]*>[\s\S]*?<\/script>/gi, '')
    .replace(/<style[^>]*>[\s\S]*?<\/style>/gi, '')
    .replace(/<nav[^>]*>[\s\S]*?<\/nav>/gi, '')
    .replace(/<header[^>]*>[\s\S]*?<\/header>/gi, '')
    .replace(/<footer[^>]*>[\s\S]*?<\/footer>/gi, '')
    .replace(/<noscript[^>]*>[\s\S]*?<\/noscript>/gi, '');
  
  // Extract title
  const titleMatch = html.match(/<title[^>]*>([^<]+)<\/title>/i);
  const title = titleMatch ? titleMatch[1].trim() : 'Untitled';
  
  // Extract main content (simplified - look for article, main, or content divs)
  const articleMatch = content.match(/<article[^>]*>([\s\S]*?)<\/article>/i) ||
                       content.match(/<main[^>]*>([\s\S]*?)<\/main>/i) ||
                       content.match(/<div[^>]*class=["'][^"']*content[^"']*["'][^>]*>([\s\S]*?)<\/div>/i);
  
  const mainContent = articleMatch ? articleMatch[1] : content;
  
  // Extract meta description
  const descMatch = html.match(/<meta[^>]*name=["']description["'][^>]*content=["']([^"']+)["']/i) ||
                    html.match(/<meta[^>]*content=["']([^"']+)["'][^>]*name=["']description["']/i);
  const description = descMatch ? descMatch[1] : '';
  
  // Extract author if available
  const authorMatch = html.match(/<meta[^>]*name=["']author["'][^>]*content=["']([^"']+)["']/i);
  const author = authorMatch ? authorMatch[1] : '';
  
  // Convert relative URLs to absolute
  const baseUrl = new URL(url);
  const domain = baseUrl.origin;
  
  const processedContent = mainContent
    .replace(/href=["']\/([^"']+)["']/gi, `href="${domain}/$1"`)
    .replace(/src=["']\/([^"']+)["']/gi, `src="${domain}/$1"`);
  
  return {
    title,
    content: processedContent,
    description,
    author,
    url,
    fetchedAt: new Date().toISOString()
  };
}

// Fetch and parse URL content
export const fetchUrl = async (url) => {
  try {
    // Validate URL
    new URL(url);
    
    // Fetch the page
    const response = await fetch(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36 Web2Evernote/1.0',
        'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,image/webp,*/*;q=0.8'
      }
    });
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const contentType = response.headers.get('content-type');
    if (!contentType || !contentType.includes('text/html')) {
      throw new Error('URL does not point to an HTML page');
    }
    
    const html = await response.text();
    
    // Extract content
    const extracted = extractContent(html, url);
    
    if (!extracted.content || extracted.content.trim().length < 50) {
      throw new Error('No meaningful content found on the page');
    }
    
    return extracted;
  } catch (error) {
    if (error.message.includes('Invalid URL')) {
      throw new Error('Invalid URL format. Please enter a valid URL starting with http:// or https://');
    }
    throw error;
  }
};
