import {X} from 'lucide-react';
import {useEffect, useRef, useState} from 'react';
import {
  DEFAULT_PROJECT_DETAIL_COPY,
  type ProjectItem,
} from '../data/projects';
import {triggerButtonRipple} from '../utils/ripple';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

const MODAL_EXIT_DURATION_MS = 230;

export function ProjectModal({project, onClose}: ProjectModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeTimerRef = useRef<number | null>(null);
  const [renderedProject, setRenderedProject] = useState<ProjectItem | null>(
    project,
  );
  const [isClosing, setIsClosing] = useState(false);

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

  const detailSections = [
    {
      heading: 'Overview',
      body: activeProject?.details?.overview ?? DEFAULT_PROJECT_DETAIL_COPY,
    },
    {
      heading: 'Problem & Objectives',
      body:
        activeProject?.details?.problemAndObjectives ??
        DEFAULT_PROJECT_DETAIL_COPY,
    },
    {
      heading: 'Development Process',
      body:
        activeProject?.details?.developmentProcess ??
        DEFAULT_PROJECT_DETAIL_COPY,
    },
  ];

  const closingSections = [
    {
      heading: 'Challenges & Solutions',
      body:
        activeProject?.details?.challengesAndSolutions ??
        DEFAULT_PROJECT_DETAIL_COPY,
    },
    {
      heading: 'Final Results',
      body: activeProject?.details?.finalResults ?? DEFAULT_PROJECT_DETAIL_COPY,
    },
  ];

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
                {activeProject.cat} · {activeProject.date}
              </span>
              <span className="st">{activeProject.status}</span>
            </div>
            <button
              type="button"
              className="ib"
              id="x"
              onClick={onClose}
              aria-label="Tutup detail proyek"
            >
              <X size={18} aria-hidden="true" />
            </button>
          </div>

          <h3 id="dlg-title">{activeProject.title}</h3>
          <p>{activeProject.desc}</p>

          {detailSections.map((section) => (
            <div key={section.heading} className="dialog-section">
              <h4>{section.heading}</h4>
              <p>{section.body}</p>
            </div>
          ))}

          <div className="dialog-section">
            <h4>Tools &amp; Technologies</h4>
            <div className="tags" style={{marginTop: '8px'}}>
              {activeProject.stack.map((tech) => (
                <code key={tech}>{tech}</code>
              ))}
            </div>
          </div>

          {closingSections.map((section) => (
            <div key={section.heading} className="dialog-section">
              <h4>{section.heading}</h4>
              <p>{section.body}</p>
            </div>
          ))}

          <div className="cta" style={{marginTop: '20px'}}>
            {activeProject.repoUrl ? (
              <a
                className="btn o"
                href={activeProject.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={triggerButtonRipple}
              >
                Repository ↗
              </a>
            ) : (
              <button
                type="button"
                className="btn o"
                disabled
                title="Repository belum ditautkan"
              >
                Repository
              </button>
            )}

            {activeProject.demoUrl ? (
              <a
                className="btn o"
                href={activeProject.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={triggerButtonRipple}
              >
                Live demo ↗
              </a>
            ) : (
              <button
                type="button"
                className="btn o"
                disabled
                title="Live demo belum tersedia"
              >
                Live demo
              </button>
            )}
          </div>
        </div>
      )}
    </dialog>
  );
}
