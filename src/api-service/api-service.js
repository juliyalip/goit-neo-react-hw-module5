import axios from "axios";

export const BASE_URL = 'https://api.themoviedb.org/3/'
const KEY = 'eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiIxMjA2ZTE2ZTE5OGIxMzZmYmUzYWQ1YjQ2Nzg2YTBlMiIsIm5iZiI6MTY5Njc3NDk4Ni4zMTAwMDAyLCJzdWIiOiI2NTIyYmI0YTBjYjMzNTE2ZmVjMzc1ZjQiLCJzY29wZXMiOlsiYXBpX3JlYWQiXSwidmVyc2lvbiI6MX0.pl9OOPN_lv48SgTd8f80wlm8jSfsnPeUiJ4u9cNBZQM'

const options = {
    headers: {
        Authorization: `Bearer ${KEY}`,
        accept: "application/json"
    }
};

export const fetchTrendingMovies = async () => {
    const { data } = await axios.get(`${BASE_URL}trending/movie/day`, options);
    return data.results

}

export const searchMovies = async (query) => {
    const { data } = await axios.get(`${BASE_URL}search/movie?query=${query}&include_adult=false&language=en-US&page=1`, options)
    return data.results
}

export const fetchMovie = async (id) => {
    const { data } = await axios.get(`${BASE_URL}movie/${id}`, options)
    return data
}

export const fetchCast = async (id) => {
    const { data } = await axios.get(`${BASE_URL}movie/${id}/credits`, options);
    return data
}

export const fetchReviews = async (id) => {
    const { data } = await axios.get(`${BASE_URL}movie/${id}/reviews`, options);
    return data.results
}