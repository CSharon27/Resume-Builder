
document.addEventListener('DOMContentLoaded', () => {
    // Mobile Menu Toggle
    const mobileMenuBtn = document.getElementById('mobile-menu');
    const navMenu = document.querySelector('.nav-menu');

    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            mobileMenuBtn.classList.toggle('active');
        });
    }

    // Smooth Scrolling
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            navMenu.classList.remove('active'); // Close menu on click
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });

    // Real-time Resume Update
    const form = document.getElementById('resume-form');

    // Mappings for simple fields
    const inputs = {
        'fullName': 'preview-name',
        'jobTitle': 'preview-title',
        'email': 'preview-email',
        'phone': 'preview-phone',
        'address': 'preview-address',
        'summary': 'preview-summary'
    };

    // Attach listeners to simple inputs
    for (const [inputId, previewId] of Object.entries(inputs)) {
        const inputElement = document.getElementById(inputId);
        const previewElement = document.getElementById(previewId);

        if (inputElement && previewElement) {
            inputElement.addEventListener('input', (e) => {
                // For contact info, we might want to keep the icon
                if (inputId === 'email') {
                    previewElement.innerHTML = `<i class="fas fa-envelope"></i> ${e.target.value || 'email@example.com'}`;
                } else if (inputId === 'phone') {
                    previewElement.innerHTML = `<i class="fas fa-phone"></i> ${e.target.value || '+1 234 567 890'}`;
                } else if (inputId === 'address') {
                    previewElement.innerHTML = `<i class="fas fa-map-marker-alt"></i> ${e.target.value || 'Address, City'}`;
                } else {
                    previewElement.textContent = e.target.value || inputElement.getAttribute('placeholder');
                }
            });
        }
    }

    // Skills Listener
    const skillsInput = document.getElementById('skills');
    const skillsList = document.getElementById('preview-skills-list');

    if (skillsInput && skillsList) {
        skillsInput.addEventListener('input', (e) => {
            const skills = e.target.value.split(',').map(s => s.trim()).filter(s => s);
            if (skills.length > 0) {
                skillsList.innerHTML = skills.map(skill => `<li>${skill}</li>`).join('');
            } else {
                skillsList.innerHTML = '<li>HTML</li><li>CSS</li><li>JavaScript</li>'; // Default
            }
        });
    }

    // Dynamic Experience Fields
    document.querySelector('.builder-form-container').addEventListener('input', (e) => {
        if (e.target.closest('#experience-fields')) {
            updateExperiencePreview();
        }
        if (e.target.closest('#education-fields')) {
            updateEducationPreview();
        }
        if (e.target.closest('#project-fields')) {
            updateProjectPreview();
        }
    });

    // Initial Load
    loadExample();
});

// Update Experience Preview
function updateExperiencePreview() {
    const container = document.getElementById('preview-experience-list');
    const items = document.querySelectorAll('.experience-item');
    let html = '';

    items.forEach(item => {
        const title = item.querySelector('.exp-title').value;
        const company = item.querySelector('.exp-company').value;
        const duration = item.querySelector('.exp-duration').value;
        const desc = item.querySelector('.exp-desc').value;

        if (title || company) {
            html += `
                <div class="resume-item">
                    <div class="resume-item-header">
                        <h4 class="resume-item-title">${title}</h4>
                        <span class="resume-item-company">${company}</span>
                        <span class="resume-item-date">${duration}</span>
                    </div>
                    <p class="resume-item-desc">${desc}</p>
                </div>
            `;
        }
    });

    container.innerHTML = html;
}

// Update Education Preview
function updateEducationPreview() {
    const container = document.getElementById('preview-education-list');
    const items = document.querySelectorAll('.education-item');
    let html = '';

    items.forEach(item => {
        const degree = item.querySelector('.edu-degree').value;
        const school = item.querySelector('.edu-school').value;
        const year = item.querySelector('.edu-year').value;

        if (degree || school) {
            html += `
                <div class="resume-item">
                     <div class="resume-item-header">
                        <h4 class="resume-item-title">${degree}</h4>
                        <span class="resume-item-company">${school}</span>
                        <span class="resume-item-date">${year}</span>
                    </div>
                </div>
            `;
        }
    });

    container.innerHTML = html;
}

// Update Project Preview
function updateProjectPreview() {
    const container = document.getElementById('preview-project-list');
    const items = document.querySelectorAll('.project-item');
    let html = '';

    items.forEach(item => {
        const name = item.querySelector('.proj-name').value;
        const desc = item.querySelector('.proj-desc').value;

        if (name) {
            html += `
                <div class="resume-item">
                    <h4 class="resume-item-title">${name}</h4>
                    <p class="resume-item-desc">${desc}</p>
                </div>
            `;
        }
    });

    container.innerHTML = html;
}

// Add New Fields
function addExperience() {
    const container = document.getElementById('experience-fields');
    const newItem = document.createElement('div');
    newItem.className = 'experience-item';
    newItem.innerHTML = `
        <div class="form-group">
            <label>Job Title</label>
            <input type="text" class="exp-title" placeholder="e.g. Senior Developer">
        </div>
        <div class="form-group">
            <label>Company</label>
            <input type="text" class="exp-company" placeholder="e.g. Tech Corp">
        </div>
        <div class="form-group">
            <label>Duration</label>
            <input type="text" class="exp-duration" placeholder="e.g. 2024 - Present">
        </div>
        <div class="form-group">
            <label>Description</label>
            <textarea class="exp-desc" rows="2" placeholder="Describe your responsibilities..."></textarea>
        </div>
    `;
    container.appendChild(newItem);
}

function addEducation() {
    const container = document.getElementById('education-fields');
    const newItem = document.createElement('div');
    newItem.className = 'education-item';
    newItem.innerHTML = `
        <div class="form-group">
            <label>Degree / Course</label>
            <input type="text" class="edu-degree" placeholder="e.g. Master's">
        </div>
        <div class="form-group">
            <label>University / College</label>
            <input type="text" class="edu-school" placeholder="e.g. MIT">
        </div>
        <div class="form-row">
            <div class="form-group">
                <label>Year</label>
                <input type="text" class="edu-year" placeholder="e.g. 2020 - 2022">
            </div>
        </div>
    `;
    container.appendChild(newItem);
}

function addProject() {
    const container = document.getElementById('project-fields');
    const newItem = document.createElement('div');
    newItem.className = 'project-item';
    newItem.innerHTML = `
        <div class="form-group">
            <label>Project Name</label>
            <input type="text" class="proj-name">
        </div>
        <div class="form-group">
            <label>Description</label>
            <textarea class="proj-desc" rows="2"></textarea>
        </div>
    `;
    container.appendChild(newItem);
}

// Template Switching
function setTemplate(templateName) {
    const preview = document.getElementById('resume-preview');
    // Remove all template classes
    preview.classList.remove('classic', 'modern', 'minimal', 'creative');
    // Add new class
    preview.classList.add(templateName);

    // Highlight active card
    document.querySelectorAll('.template-card').forEach(card => card.classList.remove('active'));
    document.querySelector(`.template-card[data-template="${templateName}"]`).classList.add('active');

    // Scroll to builder
    document.getElementById('builder').scrollIntoView({ behavior: 'smooth' });
}

// PDF Generation
function generatePDF() {
    const element = document.getElementById('resume-preview');

    // Store current transform to restore later
    const originalTransform = element.style.transform;
    // Reset transform prevents html2canvas from capturing the scaled version (which causes issues)
    element.style.transform = 'scale(1)';
    // Also ensuring absolute width is respected if scaling messed with layout context
    const originalMargin = element.style.margin;
    element.style.margin = '0 auto';

    const opt = {
        margin: 0, // no margin for the pdf itself, the element has padding
        filename: 'my-resume.pdf',
        image: { type: 'jpeg', quality: 0.98 },
        html2canvas: {
            scale: 2, // Higher scale for better resolution
            useCORS: true,
            scrollY: 0
        },
        jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }
    };

    // Use html2pdf lib
    // We use .then() to restore the transform after generation is complete
    html2pdf().set(opt).from(element).save().then(() => {
        element.style.transform = originalTransform;
        element.style.margin = originalMargin;
    }).catch(err => {
        console.error("PDF Generation Error:", err);
        element.style.transform = originalTransform; // Restore even on error
        element.style.margin = originalMargin;
    });
}

// Print Function
function printResume() {
    window.print();
}

// Zoom Preview
let currentZoom = 1;
function zoomPreview(amount) {
    currentZoom += amount;
    // Limit zoom
    if (currentZoom < 0.5) currentZoom = 0.5;
    if (currentZoom > 1.5) currentZoom = 1.5;

    document.getElementById('resume-preview').style.transform = `scale(${currentZoom})`;
}

// Clear Form
function clearForm() {
    document.getElementById('resume-form').reset();
    document.getElementById('experience-fields').innerHTML = ''; // Clear dynamic fields
    addExperience(); // Add one empty
    document.getElementById('education-fields').innerHTML = '';
    addEducation();
    document.getElementById('project-fields').innerHTML = '';

    // Reset Preview text
    document.getElementById('preview-name').textContent = 'Your Name';
    document.getElementById('preview-title').textContent = 'Job Title';
    document.getElementById('preview-summary').textContent = 'Professional Summary...';
    document.getElementById('preview-skills-list').innerHTML = '';
    document.getElementById('preview-experience-list').innerHTML = '';
    document.getElementById('preview-education-list').innerHTML = '';
    document.getElementById('preview-project-list').innerHTML = '';
}

// Load Example Data
function loadExample() {
    document.getElementById('fullName').value = 'Alex Morgan';
    document.getElementById('jobTitle').value = 'Full Stack Developer';
    document.getElementById('email').value = 'alex.morgan@example.com';
    document.getElementById('phone').value = '+1 (555) 123-4567';
    document.getElementById('address').value = 'San Francisco, CA';
    document.getElementById('summary').value = 'Passionate developer with 5 years of experience in building scalable web applications. Proficient in JavaScript, React, and Node.js.';
    document.getElementById('skills').value = 'JavaScript, React, Node.js, HTML5, CSS3, MongoDB, AWS';

    // Trigger input events to update preview
    document.querySelectorAll('#resume-form input, #resume-form textarea').forEach(input => {
        input.dispatchEvent(new Event('input'));
    });

    // Manually trigger for complex fields if needed or rebuild DOM
    const expHeader = document.querySelector('.experience-item');
    if (expHeader) {
        expHeader.querySelector('.exp-title').value = 'Senior Frontend Engineer';
        expHeader.querySelector('.exp-company').value = 'TechGlobal Inc.';
        expHeader.querySelector('.exp-duration').value = '2022 - Present';
        expHeader.querySelector('.exp-desc').value = 'Leading the frontend team, re-architecting the legacy codebase to React, improving performance by 40%.';
    }

    updateExperiencePreview();
    updateEducationPreview();
}
