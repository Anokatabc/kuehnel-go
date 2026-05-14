package main

import (
	"html/template"
	"log"
	"net/http"
)

type handler struct {
	http.ResponseWriter
	*http.Request
}

func main() {
	//generisch:
	// fs := http.FileServer(http.Dir("C:/IT/projects"))
	// log.Fatal(http.ListenAndServe("127.0.0.1:3000", fs))

	html := template.Must(template.ParseFiles("index.html", "header.html"))

	// html.ParseGlob("partials/*.html") //für mehrere Partials, z.B.

	http.HandleFunc("/", func(w http.ResponseWriter, r *http.Request) {
		html.Execute(w, nil)
	})

	js1 := http.FileServer(http.Dir("js"))
	http.Handle("/js/", http.StripPrefix("/js/", js1))

	//ist fortlaufend aktiv, bis durch Strg+C Unterbrochen
	log.Fatal(http.ListenAndServe("127.0.0.1:3000", nil))

}
