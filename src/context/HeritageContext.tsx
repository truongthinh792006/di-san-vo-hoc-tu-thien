import React, { createContext, useContext, useState, useCallback } from 'react';
import {
  HeritageDatabase,
  CommunitySubmission,
  TimelineEvent,
  PressArticle,
  MediaItem,
  Disciple,
  SourceReference,
  DojoStory,
  MartialItem,
} from '../types/heritage';
import { storageAdapter } from '../services/storageAdapter';

interface HeritageContextValue {
  db: HeritageDatabase;
  updateDatabase: (updater: (prev: HeritageDatabase) => HeritageDatabase) => void;
  resetDatabase: () => void;
  addSubmission: (submission: Omit<CommunitySubmission, 'id' | 'submittedAt' | 'status'>) => void;
  moderateSubmission: (id: string, status: 'approved' | 'rejected') => void;
  upsertTimelineEvent: (item: TimelineEvent) => void;
  deleteTimelineEvent: (id: string) => void;
  upsertArticle: (item: PressArticle) => void;
  deleteArticle: (id: string) => void;
  upsertMedia: (item: MediaItem) => void;
  deleteMedia: (id: string) => void;
  upsertDisciple: (item: Disciple) => void;
  deleteDisciple: (id: string) => void;
  upsertSource: (item: SourceReference) => void;
  deleteSource: (id: string) => void;
  upsertDojoStory: (item: DojoStory) => void;
  deleteDojoStory: (id: string) => void;
  upsertMartialItem: (item: MartialItem) => void;
  deleteMartialItem: (id: string) => void;
  exportBackup: () => string;
  importBackup: (rawJson: string) => void;
  getSourceById: (id: string) => SourceReference | undefined;
}

const HeritageContext = createContext<HeritageContextValue | null>(null);

function upsertById<T extends { id: string }>(list: T[], item: T): T[] {
  const exists = list.some((x) => x.id === item.id);
  if (exists) {
    return list.map((x) => (x.id === item.id ? item : x));
  }
  return [item, ...list];
}

export const HeritageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [db, setDb] = useState<HeritageDatabase>(() => storageAdapter.load());

  const updateDatabase = useCallback((updater: (prev: HeritageDatabase) => HeritageDatabase) => {
    setDb((prev) => {
      const next = updater(prev);
      storageAdapter.save(next);
      return next;
    });
  }, []);

  const resetDatabase = useCallback(() => {
    const fresh = storageAdapter.reset();
    setDb(fresh);
  }, []);

  const addSubmission = useCallback(
    (submission: Omit<CommunitySubmission, 'id' | 'submittedAt' | 'status'>) => {
      const newEntry: CommunitySubmission = {
        ...submission,
        id: `sub-${Date.now()}`,
        submittedAt: new Date().toISOString(),
        status: 'pending',
      };
      updateDatabase((prev) => ({
        ...prev,
        submissions: [newEntry, ...prev.submissions],
      }));
    },
    [updateDatabase]
  );

  const moderateSubmission = useCallback(
    (id: string, status: 'approved' | 'rejected') => {
      updateDatabase((prev) => ({
        ...prev,
        submissions: prev.submissions.map((s) => (s.id === id ? { ...s, status } : s)),
      }));
    },
    [updateDatabase]
  );

  const upsertTimelineEvent = useCallback(
    (item: TimelineEvent) => {
      updateDatabase((prev) => ({
        ...prev,
        timeline: upsertById(prev.timeline, item).sort((a, b) => a.yearSort - b.yearSort),
      }));
    },
    [updateDatabase]
  );

  const deleteTimelineEvent = useCallback(
    (id: string) => {
      updateDatabase((prev) => ({
        ...prev,
        timeline: prev.timeline.filter((x) => x.id !== id),
      }));
    },
    [updateDatabase]
  );

  const upsertArticle = useCallback(
    (item: PressArticle) => {
      updateDatabase((prev) => ({
        ...prev,
        articles: upsertById(prev.articles, item),
      }));
    },
    [updateDatabase]
  );

  const deleteArticle = useCallback(
    (id: string) => {
      updateDatabase((prev) => ({
        ...prev,
        articles: prev.articles.filter((x) => x.id !== id),
      }));
    },
    [updateDatabase]
  );

  const upsertMedia = useCallback(
    (item: MediaItem) => {
      updateDatabase((prev) => ({
        ...prev,
        gallery: upsertById(prev.gallery, item),
      }));
    },
    [updateDatabase]
  );

  const deleteMedia = useCallback(
    (id: string) => {
      updateDatabase((prev) => ({
        ...prev,
        gallery: prev.gallery.filter((x) => x.id !== id),
      }));
    },
    [updateDatabase]
  );

  const upsertDisciple = useCallback(
    (item: Disciple) => {
      updateDatabase((prev) => ({
        ...prev,
        disciples: upsertById(prev.disciples, item).sort((a, b) => a.generation - b.generation),
      }));
    },
    [updateDatabase]
  );

  const deleteDisciple = useCallback(
    (id: string) => {
      updateDatabase((prev) => ({
        ...prev,
        disciples: prev.disciples.filter((x) => x.id !== id),
      }));
    },
    [updateDatabase]
  );

  const upsertSource = useCallback(
    (item: SourceReference) => {
      updateDatabase((prev) => ({
        ...prev,
        sources: upsertById(prev.sources, item),
      }));
    },
    [updateDatabase]
  );

  const deleteSource = useCallback(
    (id: string) => {
      updateDatabase((prev) => ({
        ...prev,
        sources: prev.sources.filter((x) => x.id !== id),
      }));
    },
    [updateDatabase]
  );

  const upsertDojoStory = useCallback(
    (item: DojoStory) => {
      updateDatabase((prev) => ({
        ...prev,
        dojoStories: upsertById(prev.dojoStories, item),
      }));
    },
    [updateDatabase]
  );

  const deleteDojoStory = useCallback(
    (id: string) => {
      updateDatabase((prev) => ({
        ...prev,
        dojoStories: prev.dojoStories.filter((x) => x.id !== id),
      }));
    },
    [updateDatabase]
  );

  const upsertMartialItem = useCallback(
    (item: MartialItem) => {
      updateDatabase((prev) => ({
        ...prev,
        martialHeritage: upsertById(prev.martialHeritage, item),
      }));
    },
    [updateDatabase]
  );

  const deleteMartialItem = useCallback(
    (id: string) => {
      updateDatabase((prev) => ({
        ...prev,
        martialHeritage: prev.martialHeritage.filter((x) => x.id !== id),
      }));
    },
    [updateDatabase]
  );

  const exportBackup = useCallback(() => storageAdapter.exportJson(db), [db]);

  const importBackup = useCallback((rawJson: string) => {
    const imported = storageAdapter.importJson(rawJson);
    setDb(imported);
  }, []);

  const getSourceById = useCallback(
    (id: string) => db.sources.find((s) => s.id === id),
    [db.sources]
  );

  return (
    <HeritageContext.Provider
      value={{
        db,
        updateDatabase,
        resetDatabase,
        addSubmission,
        moderateSubmission,
        upsertTimelineEvent,
        deleteTimelineEvent,
        upsertArticle,
        deleteArticle,
        upsertMedia,
        deleteMedia,
        upsertDisciple,
        deleteDisciple,
        upsertSource,
        deleteSource,
        upsertDojoStory,
        deleteDojoStory,
        upsertMartialItem,
        deleteMartialItem,
        exportBackup,
        importBackup,
        getSourceById,
      }}
    >
      {children}
    </HeritageContext.Provider>
  );
};

export function useHeritage(): HeritageContextValue {
  const ctx = useContext(HeritageContext);
  if (!ctx) {
    throw new Error('useHeritage must be used inside HeritageProvider');
  }
  return ctx;
}
