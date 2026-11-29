import {X} from 'lucide-react';
import {useEffect, useRef} from 'react';
import {
  DEFAULT_PROJECT_DETAIL_COPY,
  type ProjectItem,
} from '../data/projects';
import {triggerButtonRipple} from '../utils/ripple';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({project, onClose}: ProjectModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) {
      return;
    }

    if (project) {
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [project]);

  const detailSections = [
    {
      heading: 'Overview',
      body: project?.details?.overview ?? DEFAULT_PROJECT_DETAIL_COPY,
    },
    {
      heading: 'Problem & Objectives',
      body:
        project?.details?.problemAndObjectives ?? DEFAULT_PROJECT_DETAIL_COPY,
    },
    {
      heading: 'Development Process',
      body:
        project?.details?.developmentProcess ?? DEFAULT_PROJECT_DETAIL_COPY,
    },
  ];

  const closingSections = [
    {
      heading: 'Challenges & Solutions',
      body:
        project?.details?.challengesAndSolutions ??
        DEFAULT_PROJECT_DETAIL_COPY,
    },
    {
      heading: 'Final Results',
      body: project?.details?.finalResults ?? DEFAULT_PROJECT_DETAIL_COPY,
    },
  ];

  return (
    <dialog
      ref={dialogRef}
      id="dlg"
      className="project-dialog"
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
      {project && (
        <div id="dc">
          <div className="dialog-head">
            <div className="meta" style={{flex: 1}}>
              <span>
                {project.cat} · {project.date}
              </span>
              <span className="st">{project.status}</span>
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

          <h3 id="dlg-title">{project.title}</h3>
          <p>{project.desc}</p>

          {detailSections.map((section) => (
            <div key={section.heading}>
              <h4>{section.heading}</h4>
              <p>{section.body}</p>
            </div>
          ))}

          <h4>Tools &amp; Technologies</h4>
          <div className="tags" style={{marginTop: '8px'}}>
            {project.stack.map((tech) => (
              <code key={tech}>{tech}</code>
            ))}
          </div>

          {closingSections.map((section) => (
            <div key={section.heading}>
              <h4>{section.heading}</h4>
              <p>{section.body}</p>
            </div>
          ))}

          <div className="cta" style={{marginTop: '20px'}}>
            {project.repoUrl ? (
              <a
                className="btn o"
                href={project.repoUrl}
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

            {project.demoUrl ? (
              <a
                className="btn o"
                href={project.demoUrl}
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
