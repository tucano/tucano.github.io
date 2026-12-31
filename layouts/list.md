# {{ .Title }}

{{ with .Description }}> {{ . }}

{{ end }}{{ range .RegularPagesRecursive }}- [{{ .Title }}]({{ (.OutputFormats.Get "md").Permalink }})
{{ end }}
