# {{ site.Title }}

> {{ site.Params.description }}

{{ range site.Sections }}- [{{ .Title }}]({{ (.OutputFormats.Get "md").Permalink }})
{{ end }}- [Complete portfolio]({{ "llms-full.txt" | absURL }})
- [Structured data]({{ "api/knowledge.json" | absURL }})
{{ range (partialCached "knowledge.html" .).profile.links }}- {{ . }}
{{ end }}
