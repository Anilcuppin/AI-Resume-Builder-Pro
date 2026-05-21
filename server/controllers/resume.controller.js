const Resume = require('../models/Resume');
const { v4: uuidv4 } = require('uuid');

// GET /api/resumes
const getResumes = async (req, res) => {
  try {
    const resumes = await Resume.find({ userId: req.user._id })
      .select('-versions -content')
      .sort({ updatedAt: -1 });
    res.json({ success: true, resumes });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to fetch resumes.' });
  }
};

// POST /api/resumes
const createResume = async (req, res) => {
  try {
    const { title, template } = req.body;
    const resume = await Resume.create({
      userId: req.user._id,
      title: title || 'Untitled Resume',
      template: template || 'modern',
      content: {
        personal: { name: req.user.name, email: req.user.email },
        skills: { technical: [], soft: [], tools: [] },
        experience: [],
        education: [],
        projects: [],
        certifications: [],
      },
    });
    res.status(201).json({ success: true, resume });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Failed to create resume.' });
  }
};

// GET /api/resumes/:id
const getResume = async (req, res) => {
  try {
    const resume = await Resume.findOne({
      _id: req.params.id,
      userId: req.user._id,
    });
    if (!resume) {
      return res.status(404).json({ success: false, message: 'Resume not found.' });
    }
    res.json({ success: true, resume });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to fetch resume.' });
  }
};

// PUT /api/resumes/:id
const updateResume = async (req, res) => {
  try {
    const { title, template, content, atsScore, jobTarget } = req.body;

    const resume = await Resume.findOne({
      _id: req.params.id,
      userId: req.user._id,
    });

    if (!resume) {
      return res.status(404).json({ success: false, message: 'Resume not found.' });
    }

    if (title !== undefined) resume.title = title;
    if (template !== undefined) resume.template = template;
    if (atsScore !== undefined) resume.atsScore = atsScore;
    if (jobTarget !== undefined) resume.jobTarget = jobTarget;
    if (content !== undefined) {
      resume.content = { ...resume.content.toObject(), ...content };
    }

    await resume.save();
    res.json({ success: true, resume });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Failed to update resume.' });
  }
};

// DELETE /api/resumes/:id
const deleteResume = async (req, res) => {
  try {
    const resume = await Resume.findOneAndDelete({
      _id: req.params.id,
      userId: req.user._id,
    });
    if (!resume) {
      return res.status(404).json({ success: false, message: 'Resume not found.' });
    }
    res.json({ success: true, message: 'Resume deleted successfully.' });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to delete resume.' });
  }
};

// POST /api/resumes/:id/save-version
const saveVersion = async (req, res) => {
  try {
    const resume = await Resume.findOne({
      _id: req.params.id,
      userId: req.user._id,
    });
    if (!resume) {
      return res.status(404).json({ success: false, message: 'Resume not found.' });
    }

    const version = {
      savedAt: new Date(),
      label: req.body.label || `Version ${resume.versions.length + 1}`,
      snapshot: resume.content.toObject(),
    };
    resume.versions.push(version);

    // Keep only last 10 versions
    if (resume.versions.length > 10) {
      resume.versions = resume.versions.slice(-10);
    }

    await resume.save();
    res.json({ success: true, message: 'Version saved!', versions: resume.versions });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to save version.' });
  }
};

// GET /api/resumes/:id/versions
const getVersions = async (req, res) => {
  try {
    const resume = await Resume.findOne(
      { _id: req.params.id, userId: req.user._id },
      'versions'
    );
    if (!resume) {
      return res.status(404).json({ success: false, message: 'Resume not found.' });
    }
    res.json({ success: true, versions: resume.versions });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to fetch versions.' });
  }
};

// POST /api/resumes/:id/share
const generateShareLink = async (req, res) => {
  try {
    const resume = await Resume.findOne({
      _id: req.params.id,
      userId: req.user._id,
    });
    if (!resume) {
      return res.status(404).json({ success: false, message: 'Resume not found.' });
    }

    if (!resume.shareToken) {
      resume.shareToken = uuidv4();
    }
    resume.isPublic = true;
    await resume.save();

    res.json({
      success: true,
      shareToken: resume.shareToken,
      shareUrl: `${process.env.CLIENT_URL}/r/${resume.shareToken}`,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to generate share link.' });
  }
};

// GET /api/resumes/public/:token
const getPublicResume = async (req, res) => {
  try {
    const resume = await Resume.findOne({
      shareToken: req.params.token,
      isPublic: true,
    }).select('-versions -userId');

    if (!resume) {
      return res.status(404).json({ success: false, message: 'Resume not found or not public.' });
    }
    res.json({ success: true, resume });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to fetch resume.' });
  }
};

module.exports = {
  getResumes,
  createResume,
  getResume,
  updateResume,
  deleteResume,
  saveVersion,
  getVersions,
  generateShareLink,
  getPublicResume,
};
