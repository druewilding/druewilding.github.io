# Charts need the site's CSS, which RSS readers don't load: without it, they're
# black shapes and loose numbers. So in the feed, each one is a link to the post.
Jekyll::Hooks.register :pages, :post_render do |page|
  next unless page.url == "/feed.xml"

  page.output = page.output.gsub(%r{<content type="html" xml:base="([^"]+)">.*?</content>}m) do |content|
    address = Regexp.last_match(1)
    content.gsub(%r{<figure class="post-chart">.*?</figure>}m) do |chart|
      title = chart[%r{<figcaption[^>]*>(.*?)</figcaption>}m, 1]
      %(<p><a href="#{address}">#{["See this chart on my site", title].compact.join(": ")}</a></p>)
    end
  end
end
