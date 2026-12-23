import {X} from 'lucide-react';
import {useEffect, useRef, useState} from 'react';
import type {ProjectItem} from '../data/projects';
import {
  getLocalizedCategory,
  UI_COPY,
  type Language,
} from '../i18n/translations';
import {buildProjectDetailSections} from '../utils/projectDetails';
import {triggerButtonRipple} from '../utils/ripple';

interface ProjectModalProps {
  lang: Language;
  project: ProjectItem | null;
  onClose: () => void;
}

const MODAL_EXIT_DURATION_MS = 230;

export function ProjectModal({lang, project, onClose}: ProjectModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeTimerRef = useRef<number | null>(null);
  const [renderedProject, setRenderedProject] = useState<ProjectItem | null>(
    project,
  );
  const [isClosing, setIsClosing] = useState(false);
  const copy = UI_COPY[lang];

  useEffect(() => {
    return () => {
      if (closeTimerRef.current !== null) {
        window.clearTimeout(closeTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) {
      return;
    }

    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }

    if (project) {
      setIsClosing(false);
      setRenderedProject(project);
      if (!dialog.open) {
        dialog.showModal();
      }
      return;
    }

    if (dialog.open) {
      const reducedMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)',
      ).matches;

      if (reducedMotion) {
        dialog.close();
        setIsClosing(false);
        setRenderedProject(null);
        return;
      }

      setIsClosing(true);
      closeTimerRef.current = window.setTimeout(() => {
        if (dialog.open) {
          dialog.close();
        }
        setIsClosing(false);
        setRenderedProject(null);
        closeTimerRef.current = null;
      }, MODAL_EXIT_DURATION_MS);
    } else {
      setIsClosing(false);
      setRenderedProject(null);
    }
  }, [project]);

  const activeProject = project ?? renderedProject;
  const {beforeStack, afterStack} = buildProjectDetailSections(
    activeProject,
    copy.projectDetailHeadings,
  );
  const highlights = activeProject?.details?.highlights ?? [];
  const role = activeProject?.details?.role?.trim();
  const aiNote = activeProject?.details?.aiNote?.trim();
  const hasActions = Boolean(
    activeProject?.repoUrl ||
      activeProject?.demoUrl ||
      activeProject?.repoPending,
  );

  return (
    <dialog
      ref={dialogRef}
      id="dlg"
      className={`project-dialog${isClosing ? ' is-closing' : ''}`}
      data-closing={isClosing ? 'true' : 'false'}
      aria-labelledby="dlg-title"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === dialogRef.current) {
          onClose();
        }
      }}
    >
      {activeProject && (
        <div id="dc" className="dialog-content-flow">
          <div className="dialog-head">
            <div className="meta" style={{flex: 1}}>
              <span>
                {getLocalizedCategory(activeProject.cat, lang)} ·{' '}
                {activeProject.date}
              </span>
              <span className="st">{activeProject.status}</span>
            </div>
            <button
              type="button"
              className="ib"
              id="x"
              onClick={onClose}
              aria-label={copy.modals.closeProjectAria}
            >
              <X size={18} aria-hidden="true" />
            </button>
          </div>

          <h3 id="dlg-title">{activeProject.title}</h3>
          {role && (
            <p className="dialog-role">
              {copy.modals.roleLabel}: {role}
            </p>
          )}
          <p className="dialog-lead">{activeProject.desc}</p>

          {beforeStack.map((section) => (
            <div key={section.key} className="dialog-section">
              <h4>{section.heading}</h4>
              <p>{section.body}</p>
            </div>
          ))}

          {highlights.length > 0 && (
            <div className="dialog-section">
              <h4>{copy.modals.highlightsHeading}</h4>
              <ul className="dialog-list">
                {highlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          )}

          {activeProject.stack.length > 0 && (
            <div className="dialog-section">
              <h4>{copy.modals.toolsHeading}</h4>
              <div className="tags" style={{marginTop: '8px'}}>
                {activeProject.stack.map((tech) => (
                  <code key={tech}>{tech}</code>
                ))}
              </div>
            </div>
          )}

          {afterStack.map((section) => (
            <div key={section.key} className="dialog-section">
              <h4>{section.heading}</h4>
              <p>{section.body}</p>
            </div>
          ))}

          {aiNote && (
            <div className="dialog-note" role="note">
              <p>{aiNote}</p>
            </div>
          )}

          {hasActions && (
            <div className="cta" style={{marginTop: '20px'}}>
              {activeProject.repoUrl ? (
                <a
                  className="btn o"
                  href={activeProject.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={triggerButtonRipple}
                >
                  {copy.modals.repoLabel}
                </a>
              ) : activeProject.repoPending ? (
                <button
                  type="button"
                  className="btn o"
                  disabled
                  title={copy.modals.repoPendingTitle}
                >
                  {copy.modals.repoPendingLabel}
                </button>
              ) : null}

              {activeProject.demoUrl && (
                <a
                  className="btn"
                  href={activeProject.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={triggerButtonRipple}
                >
                  {copy.modals.liveDemoLabel}
                </a>
              )}
            </div>
          )}
        </div>
      )}
    </dialog>
  );
}
