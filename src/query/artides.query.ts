import {
  QUERY_ARTICLES_KEY,
  QUERY_ARTICLE_KEY,
  QUERY_COMMENTS_KEY,
  QUERY_TAG_KEY,
} from "@/constants/query.constant";
import {
  getArticle,
  getArticles,
  createArticle,
  updateArticle,
  deleteArticle,
  getComments,
  createComment,
  deleteComment,
  favoriteArticle,
  unfavoriteArticle,
} from "@/repositories/articles/articlesRepository";
import {
  createArticleParam,
  createCommentParam,
  deleteArticleParam,
  deleteCommentParam,
  favoriteParam,
  updateArticleParam,
} from "@/repositories/articles/articlesRepository.param";
import { getTags } from "@/repositories/tags/tagsRepository";
import { useMutation, useQueries } from "@tanstack/react-query";

export const useGetArticlesQueries = (
  isGlobal: boolean,
  page: number,
  selectedTag: string
) => {
  return useQueries({
    queries: [
      {
        queryKey: [QUERY_ARTICLES_KEY, isGlobal, selectedTag, page],
        queryFn: () =>
          getArticles({ isGlobal, selectedTag, page }).then((res) => res.data),
        staleTime: 20000,
      },
      {
        queryKey: [QUERY_TAG_KEY],
        queryFn: () => getTags().then((res) => res.data.tags),
        staleTime: 20000,
      },
    ],
  });
};

export const useGetArticleQueries = (slug: string) => {
  return useQueries({
    queries: [
      {
        queryKey: [QUERY_ARTICLE_KEY, slug],
        queryFn: () => getArticle({ slug }).then((res) => res.data.article),
        staleTime: 20000,
      },
      {
        queryKey: [QUERY_COMMENTS_KEY, slug],
        queryFn: () => getComments({ slug }).then((res) => res.data.comments),
        staleTime: 20000,
      },
    ],
  });
};

export const useCreateArticleMutation = () =>
  useMutation({
    mutationFn: (params: createArticleParam) => createArticle(params),
  });

export const useUpdateArticleMutation = () =>
  useMutation({
    mutationFn: (params: updateArticleParam) => updateArticle(params),
  });

export const useDeleteArticleMutation = () =>
  useMutation({
    mutationFn: (params: deleteArticleParam) => deleteArticle(params),
  });

export const useCreateCommentMutation = () =>
  useMutation({
    mutationFn: (params: createCommentParam) => createComment(params),
  });

export const useDeleteCommentMutation = () =>
  useMutation({
    mutationFn: (params: deleteCommentParam) => deleteComment(params),
  });

export const useFavoriteArticleMutation = () =>
  useMutation({
    mutationFn: (params: favoriteParam) => favoriteArticle(params),
  });

export const useUnfavoriteArticleMutation = () =>
  useMutation({
    mutationFn: (params: favoriteParam) => unfavoriteArticle(params),
  });
