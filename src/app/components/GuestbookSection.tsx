import {onAuthStateChanged, type User} from 'firebase/auth';
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  limit,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  writeBatch,
  type Timestamp,
} from 'firebase/firestore';
import {
  CornerDownRight,
  LogOut,
  MessageSquareText,
  ShieldCheck,
  Sparkles,
  Trash2,
} from 'lucide-react';
import {useEffect, useMemo, useState} from 'react';
import {UI_COPY, type Language} from '../i18n/translations';
import {
  auth,
  db,
  handleFirestoreError,
  isQuotaExceededError,
  isVerifiedOwner,
  OperationType,
  signInOwnerWithGoogle,
  signOutOwner,
} from '../lib/firebase';
import {
  formatGuestbookDate,
  getAvatarInitial,
  getAvatarTone,
  getRemainingCooldownSeconds,
  groupGuestbookEntries,
  GUESTBOOK_QUERY_LIMIT,
  loadSavedGuestbookName,
  markPostTimestamp,
  saveGuestbookName,
  validateGuestbookInput,
  type GuestbookEntry,
} from '../utils/guestbookValidation';
import {GuestbookComposer} from './GuestbookComposer';
import {GuestbookMessage} from './GuestbookMessage';
import {MatchaBranchSvg} from './MatchaOrnaments';

interface GuestbookSectionProps {
  lang: Language;
}

const GUESTBOOK_PATH = 'guestbook';

export function GuestbookSection({lang}: GuestbookSectionProps) {
  const copy = UI_COPY[lang].guestbook;

  const [entries, setEntries] = useState<GuestbookEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [feedError, setFeedError] = useState<string | null>(null);
  const [actionError, setActionError] = useState<string | null>(null);

  const [visitorName, setVisitorName] = useState<string>(() =>
    loadSavedGuestbookName(),
  );
  const [replyingToId, setReplyingToId] = useState<string | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const [user, setUser] = useState<User | null>(null);
  const [authBusy, setAuthBusy] = useState(false);
  const [authNotice, setAuthNotice] = useState<string | null>(null);

  const [cooldownSeconds, setCooldownSeconds] = useState<number>(() =>
    getRemainingCooldownSeconds(),
  );
  const [retryTick, setRetryTick] = useState(0);

  const isOwnerSession = isVerifiedOwner(user);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      if (currentUser && isVerifiedOwner(currentUser)) {
        setAuthNotice(null);
        setVisitorName((prev) => prev.trim() || 'Angga');
      }
    });
    return unsubscribe;
  }, []);

  useEffect(() => {
    if (cooldownSeconds <= 0) {
      return;
    }
    const timer = window.setInterval(() => {
      setCooldownSeconds(getRemainingCooldownSeconds());
    }, 500);
    return () => window.clearInterval(timer);
  }, [cooldownSeconds]);

  useEffect(() => {
    setLoading(true);
    setFeedError(null);

    const liveQuery = query(
      collection(db, GUESTBOOK_PATH),
      orderBy('createdAt', 'desc'),
      limit(GUESTBOOK_QUERY_LIMIT),
    );

    const unsubscribe = onSnapshot(
      liveQuery,
      (snapshot) => {
        const nextEntries: GuestbookEntry[] = snapshot.docs.map((snap) => {
          const data = snap.data() as {
            name?: unknown;
            message?: unknown;
            parentId?: unknown;
            isOwner?: unknown;
            ownerUid?: unknown;
            createdAt?: Timestamp | null;
          };
          const createdAt = data.createdAt;
          return {
            id: snap.id,
            name: typeof data.name === 'string' ? data.name : 'Anon',
            message: typeof data.message === 'string' ? data.message : '',
            parentId:
              typeof data.parentId === 'string' ? data.parentId : null,
            isOwner: data.isOwner === true,
            ownerUid:
              typeof data.ownerUid === 'string' ? data.ownerUid : null,
            createdAtMs:
              createdAt && typeof createdAt.toMillis === 'function'
                ? createdAt.toMillis()
                : null,
          };
        });
        setEntries(nextEntries);
        setLoading(false);
      },
      (error) => {
        setLoading(false);
        if (isQuotaExceededError(error)) {
          setFeedError(copy.errors.quotaExceeded);
        } else {
          setFeedError(copy.errors.loadFailed);
        }
        try {
          handleFirestoreError(error, OperationType.LIST, GUESTBOOK_PATH);
        } catch {
          // Structured error already logged to console for diagnostics
        }
      },
    );

    return unsubscribe;
  }, [retryTick, copy.errors.loadFailed, copy.errors.quotaExceeded]);

  const threads = useMemo(() => groupGuestbookEntries(entries), [entries]);

  const handleNameChange = (next: string) => {
    setVisitorName(next);
    saveGuestbookName(next);
  };

  const submitEntry = async (
    payload: {name: string; message: string},
    parentId: string | null,
  ): Promise<boolean> => {
    setActionError(null);
    const remaining = getRemainingCooldownSeconds();
    if (remaining > 0) {
      setCooldownSeconds(remaining);
      return false;
    }

    const validation = validateGuestbookInput(
      payload.name,
      payload.message,
      parentId,
    );
    if (!validation.ok) {
      setActionError(copy.errors.generic);
      return false;
    }

    const asOwner = isVerifiedOwner(auth.currentUser);
    const docData = {
      name: validation.name,
      message: validation.message,
      parentId: validation.parentId,
      isOwner: asOwner,
      ownerUid: asOwner && auth.currentUser ? auth.currentUser.uid : null,
      createdAt: serverTimestamp(),
    };

    try {
      await addDoc(collection(db, GUESTBOOK_PATH), docData);
      saveGuestbookName(validation.name);
      markPostTimestamp();
      setCooldownSeconds(getRemainingCooldownSeconds());
      if (parentId !== null) {
        setReplyingToId(null);
      }
      return true;
    } catch (error) {
      if (isQuotaExceededError(error)) {
        setActionError(copy.errors.quotaExceeded);
      } else {
        setActionError(copy.errors.sendFailed);
      }
      try {
        handleFirestoreError(error, OperationType.CREATE, GUESTBOOK_PATH);
      } catch {
        // Logged structured Firestore error context
      }
      return false;
    }
  };

  const handleDeleteEntry = async (
    entry: GuestbookEntry,
    attachedReplies: GuestbookEntry[],
  ) => {
    if (!isOwnerSession) {
      return;
    }
    setDeletingId(entry.id);
    setActionError(null);

    try {
      if (entry.parentId === null && attachedReplies.length > 0) {
        const batch = writeBatch(db);
        for (const reply of attachedReplies) {
          batch.delete(doc(db, GUESTBOOK_PATH, reply.id));
        }
        batch.delete(doc(db, GUESTBOOK_PATH, entry.id));
        await batch.commit();
      } else {
        await deleteDoc(doc(db, GUESTBOOK_PATH, entry.id));
      }
      setConfirmDeleteId(null);
    } catch (error) {
      setActionError(copy.errors.deleteFailed);
      try {
        handleFirestoreError(
          error,
          OperationType.DELETE,
          `${GUESTBOOK_PATH}/${entry.id}`,
        );
      } catch {
        // Logged structured Firestore error context
      }
    } finally {
      setDeletingId(null);
    }
  };

  const handleOwnerSignIn = async () => {
    setAuthBusy(true);
    setAuthNotice(null);
    try {
      const signedInUser = await signInOwnerWithGoogle();
      if (!isVerifiedOwner(signedInUser)) {
        setAuthNotice(copy.owner.notAuthorized);
      } else {
        setAuthNotice(null);
      }
    } catch {
      setAuthNotice(copy.owner.signInCancelled);
    } finally {
      setAuthBusy(false);
    }
  };

  const handleOwnerSignOut = async () => {
    setAuthBusy(true);
    try {
      await signOutOwner();
      setAuthNotice(null);
      setConfirmDeleteId(null);
    } finally {
      setAuthBusy(false);
    }
  };

  return (
    <section id="guestbook" className="wrap gb-section">
      <div className="matcha-corner matcha-corner-tr" aria-hidden="true">
        <MatchaBranchSvg />
      </div>

      <div className="gb-head rv">
        <div className="gb-head-main">
          <div className="eyebrow">{copy.eyebrow}</div>
          <h2>
            {copy.titleLead} <em>{copy.titleAccent}</em>
          </h2>
        </div>
        <p className="gb-head-intro">{copy.intro}</p>
      </div>

      <div className="gb-layout">
        <aside className="gb-compose-card rv" aria-label={copy.composeTitle}>
          <div className="gb-card-top">
            <span className="gb-icon-badge" aria-hidden="true">
              <MessageSquareText size={19} />
            </span>
            <div>
              <h3>{copy.composeTitle}</h3>
              <p>{copy.composeSubtitle}</p>
            </div>
          </div>

          <GuestbookComposer
            lang={lang}
            name={visitorName}
            onNameChange={handleNameChange}
            onSubmit={(payload) => submitEntry(payload, null)}
            cooldownSeconds={cooldownSeconds}
            variant="primary"
          />

          <div className="gb-owner-bar">
            {isOwnerSession ? (
              <div className="gb-owner-active">
                <span className="gb-owner-status">
                  <ShieldCheck size={14} aria-hidden="true" />
                  <span>{copy.owner.signedInLabel}</span>
                </span>
                <button
                  type="button"
                  className="gb-owner-btn"
                  onClick={() => {
                    void handleOwnerSignOut();
                  }}
                  disabled={authBusy}
                >
                  <LogOut size={13} aria-hidden="true" />
                  <span>{copy.owner.signOut}</span>
                </button>
              </div>
            ) : (
              <div className="gb-owner-idle">
                <button
                  type="button"
                  className="gb-owner-btn"
                  onClick={() => {
                    void handleOwnerSignIn();
                  }}
                  disabled={authBusy}
                >
                  <ShieldCheck size={13} aria-hidden="true" />
                  <span>
                    {user && !isOwnerSession
                      ? copy.owner.switchAccount
                      : copy.owner.signIn}
                  </span>
                </button>
                {user && !isOwnerSession && (
                  <button
                    type="button"
                    className="gb-owner-btn"
                    onClick={() => {
                      void handleOwnerSignOut();
                    }}
                    disabled={authBusy}
                  >
                    <LogOut size={13} aria-hidden="true" />
                    <span>{copy.owner.signOut}</span>
                  </button>
                )}
              </div>
            )}
            {authNotice && (
              <p className="gb-owner-notice" role="status">
                {authNotice}
              </p>
            )}
          </div>
        </aside>

        <div className="gb-feed-card rv">
          <div className="gb-feed-head">
            <div className="gb-feed-title-wrap">
              <h3>{copy.feedTitle}</h3>
              {!loading && !feedError && (
                <span className="gb-feed-count">{entries.length}</span>
              )}
            </div>
            <Sparkles size={17} className="gb-feed-spark" aria-hidden="true" />
          </div>

          {actionError && (
            <div className="gb-inline-alert" role="alert">
              <span>{actionError}</span>
            </div>
          )}

          {loading ? (
            <div className="gb-skeleton-list" aria-busy="true">
              {[0, 1, 2].map((key) => (
                <div className="gb-skeleton-row" key={key}>
                  <span className="gb-skeleton-avatar" />
                  <div className="gb-skeleton-lines">
                    <span className="gb-skeleton-bar short" />
                    <span className="gb-skeleton-bar long" />
                  </div>
                </div>
              ))}
            </div>
          ) : feedError ? (
            <div className="gb-empty-feed" role="alert">
              <p>{feedError}</p>
              <button
                type="button"
                className="btn o"
                onClick={() => setRetryTick((t) => t + 1)}
              >
                {copy.retry}
              </button>
            </div>
          ) : threads.length === 0 ? (
            <div className="gb-empty-feed">
              <p>{copy.emptyFeed}</p>
            </div>
          ) : (
            <ol className="gb-thread-list">
              {threads.map(({root, replies}) => {
                const isReplying = replyingToId === root.id;
                const isConfirmingRootDelete = confirmDeleteId === root.id;

                return (
                  <li className="gb-thread-item" key={root.id}>
                    <div className="gb-entry">
                      <span
                        className={`gb-avatar gb-tone-${getAvatarTone(root.name, root.isOwner)}`}
                        aria-hidden="true"
                      >
                        {getAvatarInitial(root.name)}
                      </span>

                      <div className="gb-entry-body">
                        <div className="gb-entry-meta">
                          <span className="gb-entry-name">{root.name}</span>
                          {root.isOwner && (
                            <span className="gb-owner-badge">
                              {copy.owner.badge}
                            </span>
                          )}
                          <time className="gb-entry-date">
                            {formatGuestbookDate(root.createdAtMs, lang)}
                          </time>
                        </div>

                        <GuestbookMessage text={root.message} />

                        <div className="gb-entry-actions">
                          <button
                            type="button"
                            className="gb-action-link"
                            onClick={() => {
                              setReplyingToId(isReplying ? null : root.id);
                              setConfirmDeleteId(null);
                            }}
                          >
                            <CornerDownRight size={14} aria-hidden="true" />
                            <span>{isReplying ? copy.cancel : copy.reply}</span>
                          </button>

                          {isOwnerSession &&
                            (isConfirmingRootDelete ? (
                              <span className="gb-confirm-del">
                                <button
                                  type="button"
                                  className="gb-del-confirm-btn"
                                  disabled={deletingId === root.id}
                                  onClick={() => {
                                    void handleDeleteEntry(root, replies);
                                  }}
                                >
                                  {deletingId === root.id
                                    ? copy.deleting
                                    : copy.confirmDelete}
                                </button>
                                <button
                                  type="button"
                                  className="gb-del-cancel-btn"
                                  onClick={() => setConfirmDeleteId(null)}
                                >
                                  {copy.cancel}
                                </button>
                              </span>
                            ) : (
                              <button
                                type="button"
                                className="gb-action-link gb-action-del"
                                onClick={() => setConfirmDeleteId(root.id)}
                                aria-label={copy.deleteAria}
                              >
                                <Trash2 size={13} aria-hidden="true" />
                                <span>{copy.delete}</span>
                              </button>
                            ))}
                        </div>

                        {replies.length > 0 && (
                          <ol className="gb-reply-list">
                            {replies.map((reply) => {
                              const isConfirmingReply =
                                confirmDeleteId === reply.id;
                              return (
                                <li
                                  key={reply.id}
                                  className={`gb-reply-item${reply.isOwner ? ' is-owner' : ''}`}
                                >
                                  <div className="gb-entry-meta">
                                    <span className="gb-entry-name">
                                      {reply.name}
                                    </span>
                                    {reply.isOwner && (
                                      <span className="gb-owner-badge">
                                        {copy.owner.badge}
                                      </span>
                                    )}
                                    <time className="gb-entry-date">
                                      {formatGuestbookDate(
                                        reply.createdAtMs,
                                        lang,
                                      )}
                                    </time>
                                    {isOwnerSession &&
                                      (isConfirmingReply ? (
                                        <span className="gb-confirm-del gb-confirm-del--reply">
                                          <button
                                            type="button"
                                            className="gb-del-confirm-btn"
                                            disabled={deletingId === reply.id}
                                            onClick={() => {
                                              void handleDeleteEntry(reply, []);
                                            }}
                                          >
                                            {deletingId === reply.id
                                              ? copy.deleting
                                              : copy.confirmDelete}
                                          </button>
                                          <button
                                            type="button"
                                            className="gb-del-cancel-btn"
                                            onClick={() =>
                                              setConfirmDeleteId(null)
                                            }
                                          >
                                            {copy.cancel}
                                          </button>
                                        </span>
                                      ) : (
                                        <button
                                          type="button"
                                          className="gb-reply-del-btn"
                                          onClick={() =>
                                            setConfirmDeleteId(reply.id)
                                          }
                                          aria-label={copy.deleteAria}
                                          title={copy.delete}
                                        >
                                          <Trash2 size={13} aria-hidden="true" />
                                        </button>
                                      ))}
                                  </div>
                                  <GuestbookMessage text={reply.message} />
                                </li>
                              );
                            })}
                          </ol>
                        )}

                        {isReplying && (
                          <div className="gb-reply-compose">
                            <GuestbookComposer
                              lang={lang}
                              name={visitorName}
                              onNameChange={handleNameChange}
                              onSubmit={(payload) =>
                                submitEntry(payload, root.id)
                              }
                              cooldownSeconds={cooldownSeconds}
                              variant="reply"
                              autoFocusMessage
                              replyingToName={root.name}
                              onCancel={() => setReplyingToId(null)}
                            />
                          </div>
                        )}
                      </div>
                    </div>
                  </li>
                );
              })}
            </ol>
          )}
        </div>
      </div>
    </section>
  );
}
