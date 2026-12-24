// External dependencies
const express = require('express');

const router = express.Router();

// Add your routes here - above the module.exports line

// R1 BRANCHING

  // remote - then go to address if 'no'

  router.post('/remote-answer', function (req, res) {

    // Get the answer from session data
    const r1remote = req.session.data['r1-remote']
  
    if (r1remote === 'yes') {
      res.redirect('/r1/questions/address')
    } else {
      res.redirect('/r1/questions/availability')
    }
  })
  
  module.exports = router;

// choose address - if "the address is not listed here"

router.post('/choose-address-answer', function (req, res) {

    // Get the answer from session data
    const r1chooseAddress = req.session.data['r1-choose-address']
  
    if (r1chooseAddress === 'not-listed') {
      res.redirect('/r1/questions/manual-address')
    } else {
      res.redirect('/r1/questions/another-location')
    }
  })

// add another location - if "answer is yes"

router.post('/another-location-answer', function (req, res) {

    // Get the answer from session data
    const r1anotherLocation = req.session.data['r1-another-location']
  
    if (r1anotherLocation === 'yes') {
      res.redirect('/r1/questions/address')
    } else {
      res.redirect('/r1/questions/check-location')
    }
  })

  // contact details - if "answer is yes"

router.post('/contact-details-answer', function (req, res) {

  // Get the answer from session data
  const r1contactDetails = req.session.data['r1-contact-details']

  if (r1contactDetails === 'yes') {
    res.redirect('/r1/questions/contact-details-change')
  } else {
    res.redirect('/r1/questions/support-volunteers')
  }
})

// R2 BRANCHING

// Add your routes here - above the module.exports line

  // remote - then go to address if 'no'

  router.post('/r2-remote-answer', function (req, res) {

    // Get the answer from session data
    const r2remote = req.session.data['r2-remote']
  
    if (r2remote === 'no') {
      res.redirect('/r2/questions/address')
    } else {
      res.redirect('/r2/questions/availability')
    }
  })
  
  module.exports = router;

// choose address - if "the address is not listed here"

router.post('/r2-choose-address-answer', function (req, res) {

    // Get the answer from session data
    const r2chooseAddress = req.session.data['r2-choose-address']
  
    if (r2chooseAddress === 'not-listed') {
      res.redirect('/r2/questions/manual-address')
    } else {
      res.redirect('/r2/questions/another-location')
    }
  })

// add another location - if "answer is yes"

router.post('/r2-another-location-answer', function (req, res) {

    // Get the answer from session data
    const r2anotherLocation = req.session.data['r2-another-location']
  
    if (r2anotherLocation === 'yes') {
      res.redirect('/r2/questions/address')
    } else {
      res.redirect('/r2/questions/check-location')
    }
  })

  // contact details - if "answer is yes"

router.post('/r2-contact-details-answer', function (req, res) {

  // Get the answer from session data
  const r2contactDetails = req.session.data['r2-contact-details']

  if (r2contactDetails === 'yes') {
    res.redirect('/r2/questions/contact-details-change')
  } else {
    res.redirect('/r2/task-list-fixed')
  }
})

  // receive applications - if "answer is yes"

  router.post('/recieve-applications-answer', function (req, res) {

    // Get the answer from session data
    const r2recieveApplications = req.session.data['r2-receive-apps']
  
    if (r2recieveApplications === 'yes') {
      res.redirect('/r2/questions/review-questions')
    } else {
      res.redirect('/r2/questions/closing-date')
    }
  })


// ROUTES FOR v9 of Volunteering

  // choose address - if answer is 'my address is not on the list'

  router.post('/select-address-answer', function (req, res) {

    // Get the answer from session data
    const v9selectAddress = req.session.data['v9-select-address']
  
    if (v9selectAddress === 'My address is not on this list') {
      res.redirect('/v9/application/manual-address')
    } else {
      res.redirect('/v9/application/email')
    }
  })

// ROUTES FOR v9 of Volunteering

  // choose address - if answer is 'my address is not on the list'

  router.post('/v9-select-address-answer', function (req, res) {

    // Get the answer from session data
    const v9selectAddress = req.session.data['v9-select-address']
  
    if (v9selectAddress === 'My address is not on this list') {
      res.redirect('/v9/application/manual-address')
    } else {
      res.redirect('/v9/application/email')
    }
  })
 
// ROUTES FOR of Volunteering

  // choose address - if answer is 'my address is not on the list'

  router.post('/v9-select-address-answer', function (req, res) {

    // Get the answer from session data
    const v9selectAddress = req.session.data['v9-select-address']
  
    if (v9selectAddress === 'My address is not on this list') {
      res.redirect('/v9/application/manual-address')
    } else {
      res.redirect('/v9/application/email')
    }
  })  


  // ROUTES FOR v9 of Volunteering

  // choose address - if answer is 'my address is not on the list'

  router.post('/v9-select-address-answer', function (req, res) {

    // Get the answer from session data
    const v9selectAddress = req.session.data['v9-select-address']
  
    if (v9selectAddress === 'My address is not on this list') {
      res.redirect('/v9/application/manual-address')
    } else {
      res.redirect('/v9/application/email')
    }
  })  

// r3 BRANCHING

// Add your routes here - above the module.exports line

  // remote - then go to address if 'no'

  router.post('/r3-remote-answer', function (req, res) {

    // Get the answer from session data
    const r3remote = req.session.data['r3-remote']
  
    if (r3remote === 'no') {
      res.redirect('/r3/questions/address')
    } else {
      res.redirect('/r3/questions/availability')
    }
  })
  
  module.exports = router;

// choose address - if "the address is not listed here"

router.post('/r3-choose-address-answer', function (req, res) {

    // Get the answer from session data
    const r3chooseAddress = req.session.data['r3-choose-address']
  
    if (r3chooseAddress === 'not-listed') {
      res.redirect('/r3/questions/manual-address')
    } else {
      res.redirect('/r3/questions/another-location')
    }
  })

// add another location - if "answer is yes"

router.post('/r3-another-location-answer', function (req, res) {

    // Get the answer from session data
    const r3anotherLocation = req.session.data['r3-another-location']
  
    if (r3anotherLocation === 'yes') {
      res.redirect('/r3/questions/address')
    } else {
      res.redirect('/r3/questions/check-location')
    }
  })

  // contact details - if "answer is no"

router.post('/r3-contact-details-answer', function (req, res) {

  // Get the answer from session data
  const r3contactDetails = req.session.data['r3-contact-details']

  if (r3contactDetails === 'no') {
    res.redirect('/r3/questions/contact-details-change')
  } else {
    res.redirect('/r3/task-list-section-1-completed')
  }
})

  // receive applications - if "answer is yes"

  router.post('/r3-recieve-applications-answer', function (req, res) {

    // Get the answer from session data
    const r3recieveApplications = req.session.data['r3-receive-apps']
  
    if (r3recieveApplications === 'yes') {
      res.redirect('/r3/questions/application-limits')
    } else {
      res.redirect('/r3/questions/alt-closing-date')
    }
  })  

    // alt-closing-date-answer - if "answer is yes"

    router.post('/r3-closing-date-answer', function (req, res) {

      // Get the answer from session data
      const r3closingDate = req.session.data['r3-closing-date']
    
      if (r3closingDate === 'yes') {
        res.redirect('/r3/questions/alt-closing-date-answer')
      } else {
        res.redirect('/r3/task-list-completed')
      }
    })  

module.exports = router;


// r4 BRANCHING

// Add your routes here - above the module.exports line

  // remote - then go to address if 'no'

  router.post('/r4-remote-answer', function (req, res) {

    // Get the answer from session data
    const r4remote = req.session.data['r4-remote']
  
    if (r4remote === 'no') {
      res.redirect('/r4/questions/address')
    } else {
      res.redirect('/r4/questions/availability')
    }
  })
  
  module.exports = router;

// choose address - if "the address is not listed here"

router.post('/r4-choose-address-answer', function (req, res) {

    // Get the answer from session data
    const r4chooseAddress = req.session.data['r4-choose-address']
  
    if (r4chooseAddress === 'not-listed') {
      res.redirect('/r4/questions/manual-address')
    } else {
      res.redirect('/r4/questions/check-location')
    }
  })

// add another location - if "answer is yes"

router.post('/r4-another-location-answer', function (req, res) {

    // Get the answer from session data
    const r4anotherLocation = req.session.data['r4-another-location']
  
    if (r4anotherLocation === 'yes') {
      res.redirect('/r4/questions/address')
    } else {
      res.redirect('/r4/questions/availability')
    }
  })

  // contact details - if "answer is no"

router.post('/r4-contact-details-answer', function (req, res) {

  // Get the answer from session data
  const r4contactDetails = req.session.data['r4-contact-details']

  if (r4contactDetails === 'no') {
    res.redirect('/r4/questions/contact-details-change')
  } else {
    res.redirect('/r4/task-list-section-1-completed')
  }
})

  // receive applications - if "answer is yes"

  router.post('/r4-recieve-applications-answer', function (req, res) {

    // Get the answer from session data
    const r4recieveApplications = req.session.data['r4-receive-apps']
  
    if (r4recieveApplications === 'yes') {
      res.redirect('/r4/questions/application-limits')
    } else {
      res.redirect('/r4/questions/alt-closing-date')
    }
  })  

    // alt-closing-date-answer - if "answer is yes"

    router.post('/r4-closing-date-answer', function (req, res) {

      // Get the answer from session data
      const r4closingDate = req.session.data['r4-closing-date']
    
      if (r4closingDate === 'yes') {
        res.redirect('/r4/questions/alt-closing-date-answer')
      } else {
        res.redirect('/r4/task-list-completed')
      }
    })  


// R5 Branching

// alt-closing-date-answer - if "answer is yes"

router.post('/r5-closing-date-answer', function (req, res) {

  // Get the answer from session data
  const r5closingDate = req.session.data['r5-closing-date']

  if (r5closingDate === 'yes') {
    res.redirect('/r5/manage-listing/questions/alt-closing-date-answer')
  } else {
    res.redirect('/r5/task-list-completed')
  }
})  

// v9 Branching for EDI questions 

// equality-questions - if answer is "yes"

router.post('/v9-equality-questions-answer', function (req, res) {

  // Get the answer from session data
  const v9equalityQuestions = req.session.data['v9-equality-questions']

  if (v9equalityQuestions === 'yes') {
    res.redirect('/v9/edi/dob')
  } else {
    res.redirect('v9/edi/equality-questions-skip')
  }
})

// v9 Branching for EDI questions 

// equality-questions - if answer is "yes"

router.post('/v9-equality-questions-answer', function (req, res) {

  // Get the answer from session data
  const v9equalityQuestions = req.session.data['v9-equality-questions']

  if (v9equalityQuestions === 'yes') {
    res.redirect('/v9/edi/dob')
  } else {
    res.redirect('v9/edi/equality-questions-skip')
  }
})

// health-conditions - if answer is "yes"

router.post('/v9-health-conditions-answer', function (req, res) {

  // Get the answer from session data
  const v9healthConditions = req.session.data['v9-health-conditions']

  if (v9healthConditions === 'yes') {
    res.redirect('/v9/edi/day-activities')
  } else {
    res.redirect('v9/edi/ethnic-group')
  }
})

// ethnic group branching

router.post('/v9-ethnic-group-answer', function (req, res) {

  // Get the answer from session data
  const v9ethnicGroup = req.session.data['v9-ethnic-group']

  if (v9ethnicGroup === 'white') {
    res.redirect('/v9/edi/background-white')
  } else if (v9ethnicGroup === 'mixed-multiple') {
    res.redirect('v9/edi/background-mixed-multiple')
  } else if (v9ethnicGroup === 'asian') {
    res.redirect('v9/edi/background-asian')
  } else if (v9ethnicGroup === 'black') {
    res.redirect('v9/edi/background-black')
  } else if (v9ethnicGroup === 'other-ethnic') {
    res.redirect('v9/edi/background-other')
  } else {
    res.redirect('v9/edi/religion')
  }
})

  // BSA Admin - if "answer is Search"

  router.post('/a1-recruiter-search-or-register-answer', function (req, res) {

    // Get the answer from session data
    const a1RecruiterSearchOrRegister = req.session.data['a1-recruiter-search-or-register']
  
  if (a1RecruiterSearchOrRegister === 'yes') {
    res.redirect('/bsa-admin/a1/search-organisation')
  } else {
    res.redirect('/bsa-admin/organisation')
  }
})

// choose address - if "the address is not listed here"

router.post('/a1-choose-address-answer', function (req, res) {

  // Get the answer from session data
  const a1chooseAddress = req.session.data['a1-trust-select-address']

  if (a1chooseAddress === 'not-listed') {
    res.redirect('/bsa-admin/a1/trust-manual-address')
  } else {
    res.redirect('/bsa-admin/a1/trust-address-check')
  }
})


module.exports = router;

// r6 BRANCHING

// Add your routes here - above the module.exports line

  // Edit Live Opportunity - remote - then go to address if 'no'

  router.post('/r6-remote-answer', function (req, res) {

    // Get the answer from session data
    const r6remote = req.session.data['r6-remote']
  
    if (r6remote === 'no') {
      res.redirect('/r6/questions/address')
    } else {
      res.redirect('/r6/questions/edit-opportunity-interstitial')
    }
  })
  
  module.exports = router;

// Edit Live Opportunity - choose address - if "the address is not listed here"

router.post('/r6-choose-address-answer', function (req, res) {

    // Get the answer from session data
    const r6chooseAddress = req.session.data['r6-choose-address']
  
    if (r6chooseAddress === 'not-listed') {
      res.redirect('/r6/questions/manual-address')
    } else {
      res.redirect('/r6/questions/check-location')
    }
  })

// Edit Live Opportunity - add another location - if "answer is yes"

router.post('/r6-another-location-answer', function (req, res) {

    // Get the answer from session data
    const r6anotherLocation = req.session.data['r6-another-location']
  
    if (r6anotherLocation === 'yes') {
      res.redirect('/r6/questions/address')
    } else {
      res.redirect('/r6/questions/edit-opportunity-interstitial')
    }
  })

// Edit Live Opportunity - contact details - if "answer is no"

router.post('/r6-contact-details-answer', function (req, res) {

  // Get the answer from session data
  const r6contactDetails = req.session.data['r6-contact-details']

  if (r6contactDetails === 'no') {
    res.redirect('/r6/questions/contact-details-change')
  } else {
    res.redirect('/r6/task-list-section-1-completed')
  }
})

    // Edit Live Opportunity - alt-closing-date-answer - if "answer is yes"

    router.post('/r6-closing-date-answer', function (req, res) {

      // Get the answer from session data
      const r6closingDate = req.session.data['r6-closing-date']
    
      if (r6closingDate === 'yes') {
        res.redirect('/r6/questions/alt-closing-date-answer')
      } else {
        res.redirect('/r6/questions/edit-opportunity-interstitial')
      }
    })  

    // Edit Live Opportunity - receive applications - if "answer is yes"

  router.post('/r6-recieve-applications-answer', function (req, res) {

    // Get the answer from session data
    const r6recieveApplications = req.session.data['r6-receive-apps']
  
    if (r6recieveApplications === 'yes') {
      res.redirect('/r6/questions/application-limits')
    } else {
      res.redirect('/r6/questions/edit-opportunity-interstitial')
    }
  })  

// r8 BRANCHING

// Add your routes here - above the module.exports line

  // Create a Live Opportunity - Recruiter location improvements

  router.post('/r8-location-answer', function (req, res) {

    // Get the answer from session data
    const r8location = req.session.data['r8-location']
  
    if (r8location === 'postcode') {
      res.redirect('/r8/questions/address')
    } else if (r8location === 'area') {
      res.redirect('r8/questions/check-location-area-name')
    } else {
      res.redirect('r8/questions/availability')
    }
  })

// Create a Live Opportunity - Recruiter location improvements - choose address - if "the address is not listed here"

router.post('/r8-choose-address-answer', function (req, res) {

// Get the answer from session data
  const r8chooseAddress = req.session.data['r8-choose-address']

  if (r8chooseAddress === 'not-listed') {
    res.redirect('/r8/questions/manual-address-larger-area')
  } else {
    res.redirect('/r8/questions/check-location-final')
  }
})

// BSA Admin iteration - Sprint 29 - Register an organisation

router.post('/a2-recruiter-search-or-register-answer', function (req, res) {

  // Get the answer from session data
  const a2RecruiterSearchOrRegister = req.session.data['a2-recruiter-search-or-register']

  if (a2RecruiterSearchOrRegister === 'search') {
    res.redirect('/bsa-admin/a2/search-organisation')
  } else if (a2RecruiterSearchOrRegister === 'register-recruiter') {
    res.redirect('/bsa-admin/organisation')
  } else {
    res.redirect('/bsa-admin/a2/register-organisation')
  }
})

router.post('/a2-parent-or-child-org-answer', function (req, res) {

  // Get the answer from session data
  const a2RecruiterSearchOrRegister = req.session.data['a2-parent-or-child-org']

  if (a2RecruiterSearchOrRegister === 'parent') {
    res.redirect('/bsa-admin/a2/parent-name')
  } else {
    res.redirect('/bsa-admin/a2/child-parent-org-association')
  }
})

// choose address - if "the address is not listed here"

router.post('/a2-choose-address-answer', function (req, res) {

  // Get the answer from session data
  const a2chooseAddress = req.session.data['a2-parent-select-address']

  if (a2chooseAddress === 'not-listed') {
    res.redirect('/bsa-admin/a2/parent-manual-address')
  } else {
    res.redirect('/bsa-admin/a2/parent-check-answers')
  }
})

// choose address - child organisation - if "the address is not listed here"

router.post('/a2-child-choose-address-answer', function (req, res) {

  // Get the answer from session data
  const a2ChildchooseAddress = req.session.data['a2-child-select-address']

  if (a2ChildchooseAddress === 'not-listed') {
    res.redirect('/bsa-admin/a2/child-manual-address')
  } else {
    res.redirect('/bsa-admin/a2/child-check-answers')
  }
})

// NHS or Non-NHS organisation

router.post('/a2-choose-nhs-org-answer', function (req, res) {

  // Get the answer from session data
  const a2chooseNHSorg = req.session.data['a2-choose-nhs-org']

  if (a2chooseNHSorg === 'nhs-org') {
    res.redirect('/bsa-admin/a2/parent-org-type')
  } else {
    res.redirect('/bsa-admin/a2/parent-declaration')
  }
})

// BSA Admin iteration - Sprint 35 - Register an organisation with image upload

router.post('/a3-recruiter-search-or-register-answer', function (req, res) {

  // Get the answer from session data
  const a3RecruiterSearchOrRegister = req.session.data['a3-recruiter-search-or-register']

  if (a3RecruiterSearchOrRegister === 'search') {
    res.redirect('/bsa-admin/a3/search-organisation')
  } else if (a3RecruiterSearchOrRegister === 'register-recruiter') {
    res.redirect('/bsa-admin/organisation')
  } else {
    res.redirect('/bsa-admin/a3/register-organisation')
  }
})

router.post('/a3-parent-or-child-org-answer', function (req, res) {

  // Get the answer from session data
  const a3RecruiterSearchOrRegister = req.session.data['a3-parent-or-child-org']

  if (a3RecruiterSearchOrRegister === 'parent') {
    res.redirect('/bsa-admin/a3/parent-name')
  } else {
    res.redirect('/bsa-admin/a3/child-parent-org-association')
  }
})

// choose address - if "the address is not listed here"

router.post('/a3-choose-address-answer', function (req, res) {

  // Get the answer from session data
  const a3chooseAddress = req.session.data['a3-parent-select-address']

  if (a3chooseAddress === 'not-listed') {
    res.redirect('/bsa-admin/a3/parent-manual-address')
  } else {
    res.redirect('/bsa-admin/a3/parent-org-logo')
  }
})

// choose address - child organisation - if "the address is not listed here"

router.post('/a3-child-choose-address-answer', function (req, res) {

  // Get the answer from session data
  const a3ChildchooseAddress = req.session.data['a3-child-select-address']

  if (a3ChildchooseAddress === 'not-listed') {
    res.redirect('/bsa-admin/a3/child-manual-address')
  } else {
    res.redirect('/bsa-admin/a3/child-check-answers')
  }
})

// NHS or Non-NHS organisation

router.post('/a3-choose-nhs-org-answer', function (req, res) {

  // Get the answer from session data
  const a3chooseNHSorg = req.session.data['a3-choose-nhs-org']

  if (a3chooseNHSorg === 'nhs-org') {
    res.redirect('/bsa-admin/a3/parent-org-type')
  } else {
    res.redirect('/bsa-admin/a3/parent-declaration')
  }
})
  
  module.exports = router;

    // What kind of opportunity are you looking for? - if "answer is 'An opportunity near me'"

router.post('/v9-opportunity-choice-answer', function (req, res) {

  // Get the answer from session data
  const v9OpportunitySelection = req.session.data['v9-opportunity-choice']

  if (v9OpportunitySelection === 'yes') {
    res.redirect('/v9/volunteering/postcode-search-v2')
  } else {
    res.redirect('/v9/volunteering/results_remote_opportunities')
  }
})

// Create Live Opportunity - r9 - contact details - if "answer is no"

router.post('/r9-contact-details-answer', function (req, res) {

  // Get the answer from session data
  const r6contactDetails = req.session.data['r9-contact-details']

  if (r6contactDetails === 'no') {
    res.redirect('/r9/questions/contact-details-change')
  } else {
    res.redirect('/r9/questions/tags')
  }
})

 // Create Live Opportunity - r9 - receive applications - if "answer is yes"

 router.post('/r9-receive-applications-answer', function (req, res) {

  // Get the answer from session data
  const r6recieveApplications = req.session.data['r9-receive-apps']

  if (r6recieveApplications === 'yes') {
    res.redirect('/r9/questions/application-limits')
  } else {
    res.redirect('/r9/questions/alt-closing-date')
  }
})  

  // Edit Live Opportunity - alt-closing-date-answer - if "answer is yes"

  router.post('/r9-closing-date-answer', function (req, res) {

    // Get the answer from session data
    const r6closingDate = req.session.data['r9-closing-date']
  
    if (r6closingDate === 'yes') {
      res.redirect('/r9/questions/alt-closing-date-answer')
    } else {
      res.redirect('/r9/task-list-completed')
    }
  })  

  // ROUTES FOR R9 user management MVP

  router.post('/r9-delete-user-answer', function (req, res) {

    // Get the answer from session data
    const r9DeleteUser = req.session.data['r9-delete-user']
  
    if (r9DeleteUser === 'no') {
      res.redirect('/r9/user-management-mvp/manage-users')
    } else {
      res.redirect('/r9/user-management-mvp/manage-users-user-deleted')
    }
  })  


  // ROUTES FOR R20 create an opportunity journey

  router.post('/r20-contact-details-answer', function (req, res) {

    // Get the answer from session data
    const r20contactDetails = req.session.data['r9-contact-details']

    if (r20contactDetails === 'no') {
      res.redirect('/r20/questions/contact-details-change')
    } else {
      req.session.data['r20-task-contact-complete'] = 'true'
      res.redirect('/r20/questions/tags')
    }
  })

  router.post('/r20-receive-applications-answer', function (req, res) {

    res.redirect('/r20/questions/alt-closing-date')
  })

  router.post('/r20-closing-date-answer', function (req, res) {

    // Get the answer from session data
    const r20closingDate = req.session.data['r9-closing-date']

    if (r20closingDate === 'yes') {
      res.redirect('/r20/questions/alt-closing-date-answer')
    } else {
      req.session.data['r20-task-closing-date-complete'] = 'true'
      res.redirect('/r20/questions/email-updates')
    }
  })

  // choose address - if "the address is not listed here"

  router.post('/r20-choose-address-answer', function (req, res) {

    // Get the answer from session data
    const r20chooseAddress = req.session.data['r9-choose-address']

    if (r20chooseAddress === 'not-listed') {
      res.redirect('/r20/questions/manual-address')
    } else {
      res.redirect('/r20/questions/another-location')
    }
  })

  // add another location - if "answer is yes"

  router.post('/r20-another-location-answer', function (req, res) {

    // Get the answer from session data
    const r20anotherLocation = req.session.data['r9-another-location']

    if (r20anotherLocation === 'yes') {
      res.redirect('/r20/questions/address')
    } else {
      res.redirect('/r20/questions/check-location')
    }
  })

  // ROUTES FOR R20 pre-application questions

  // work out the next selected question page, or the task list if none are left
  function r20NextPreApplicationPage(data, current) {

    let selected = data['r20-pre-application-questions'] || []
    if (!Array.isArray(selected)) {
      selected = [selected]
    }

    const order = ['age', 'licence', 'distance']
    const pages = {
      'age': '/r20/questions/pre-application-minimum-age',
      'licence': '/r20/questions/pre-application-licence',
      'distance': '/r20/questions/pre-application-distance'
    }

    for (const question of order.slice(order.indexOf(current) + 1)) {
      if (selected.includes(question)) {
        return pages[question]
      }
    }
    data['r20-pre-application-complete'] = 'true'
    return '/r20/questions/support-volunteers'
  }

  router.post('/r20-pre-application-questions-answer', function (req, res) {

    // Get the answer from session data
    const r20preApplication = req.session.data['r20-pre-application']

    if (r20preApplication === 'yes') {
      req.session.data['r20-pre-application-complete'] = ''
      res.redirect('/r20/questions/select-pre-application-questions')
    } else {
      req.session.data['r20-pre-application-complete'] = 'true'
      res.redirect('/r20/questions/support-volunteers')
    }
  })

  router.post('/r20-select-pre-application-questions-answer', function (req, res) {
    res.redirect(r20NextPreApplicationPage(req.session.data, null))
  })

  router.post('/r20-pre-application-minimum-age-answer', function (req, res) {
    res.redirect(r20NextPreApplicationPage(req.session.data, 'age'))
  })

  router.post('/r20-pre-application-licence-answer', function (req, res) {
    res.redirect(r20NextPreApplicationPage(req.session.data, 'licence'))
  })

  router.post('/r20-pre-application-distance-answer', function (req, res) {
    res.redirect(r20NextPreApplicationPage(req.session.data, 'distance'))
  })

  // ROUTES FOR R22 create an opportunity journey

  router.post('/r22-contact-details-answer', function (req, res) {

    // Get the answer from session data
    const r22contactDetails = req.session.data['r9-contact-details']

    if (r22contactDetails === 'no') {
      res.redirect('/r22/questions/contact-details-change')
    } else {
      req.session.data['r22-task-contact-complete'] = 'true'
      res.redirect('/r22/questions/tags')
    }
  })

  router.post('/r22-receive-applications-answer', function (req, res) {

    res.redirect('/r22/questions/alt-closing-date')
  })

  router.post('/r22-closing-date-answer', function (req, res) {

    // Get the answer from session data
    const r22closingDate = req.session.data['r9-closing-date']

    if (r22closingDate === 'yes') {
      res.redirect('/r22/questions/alt-closing-date-answer')
    } else {
      req.session.data['r22-task-closing-date-complete'] = 'true'
      res.redirect('/r22/questions/email-updates')
    }
  })

  // choose address - if "the address is not listed here"

  router.post('/r22-choose-address-answer', function (req, res) {

    // Get the answer from session data
    const r22chooseAddress = req.session.data['r9-choose-address']

    if (r22chooseAddress === 'not-listed') {
      res.redirect('/r22/questions/manual-address')
    } else {
      res.redirect('/r22/questions/another-location')
    }
  })

  // add another location - if "answer is yes"

  router.post('/r22-another-location-answer', function (req, res) {

    // Get the answer from session data
    const r22anotherLocation = req.session.data['r9-another-location']

    if (r22anotherLocation === 'yes') {
      res.redirect('/r22/questions/address')
    } else {
      res.redirect('/r22/questions/check-location')
    }
  })

  // ROUTES FOR R22 email updates (post-UR iteration Aug 2026: checkboxes for
  // per-application, weekly summary, both, or the exclusive No email updates).
  // No email updates completes the task; any yes goes on to choose who receives them

  router.post('/r22-email-updates-answer', function (req, res) {

    let selected = req.session.data['r22-email-updates'] || []
    if (!Array.isArray(selected)) {
      selected = [selected]
    }

    if (selected.length && selected.every((value) => value === 'No email updates')) {
      req.session.data['r22-task-email-complete'] = 'true'
      res.redirect('/r22/task-list')
    } else {
      res.redirect('/r22/questions/email-updates-answer')
    }
  })

  // Who will receive email updates: the email address is stored as the value;
  // "Email address not listed" goes to manual entry
  router.post('/r22-email-recipient-answer', function (req, res) {

    if (req.session.data['r22-email-recipient'] === 'Email address not listed') {
      res.redirect('/r22/questions/email-updates-manual-input')
    } else {
      res.redirect('/r22/questions/email-details')
    }
  })

  // Is this the correct email address: No goes back to choose someone else
  router.post('/r22-email-check-answer', function (req, res) {

    if (req.session.data['r22-email-check'] === 'No, I want to choose someone else') {
      res.redirect('/r22/questions/email-updates-answer')
    } else {
      req.session.data['r22-task-email-complete'] = 'true'
      res.redirect('/r22/task-list')
    }
  })

  // ROUTES FOR R22 pre-application questions

  // the distance question only applies to fixed locations. With no location
  // answer in the session (stakeholders clicking through) it stays available
  function r22DistanceQuestionAllowed(data) {
    return !['area', 'location-larger-area'].includes(data['r9-location'])
  }

  // location answer: varying locations or remote drops any stored distance
  // selection so the check answers page and volunteer side follow suit
  router.post('/r22-location-answer', function (req, res) {
    const data = req.session.data
    if (!r22DistanceQuestionAllowed(data)) {
      let selected = data['r22-pre-application-questions']
      if (selected !== undefined) {
        if (!Array.isArray(selected)) {
          selected = [selected]
        }
        data['r22-pre-application-questions'] = selected.filter((question) => question !== 'distance')
      }
    }
    res.redirect('/r22/questions/availability')
  })

  // work out the next selected question page, or the task list if none are left
  function r22NextPreApplicationPage(data, current) {

    let selected = data['r22-pre-application-questions'] || []
    if (!Array.isArray(selected)) {
      selected = [selected]
    }
    if (!r22DistanceQuestionAllowed(data)) {
      selected = selected.filter((question) => question !== 'distance')
    }

    const order = ['age', 'licence', 'distance']
    const pages = {
      'age': '/r22/questions/pre-application-minimum-age',
      'licence': '/r22/questions/pre-application-licence',
      'distance': '/r22/questions/pre-application-distance'
    }

    for (const question of order.slice(order.indexOf(current) + 1)) {
      if (selected.includes(question)) {
        return pages[question]
      }
    }
    data['r22-pre-application-complete'] = 'true'
    return '/r22/questions/support-volunteers'
  }

  router.post('/r22-select-pre-application-questions-answer', function (req, res) {
    res.redirect(r22NextPreApplicationPage(req.session.data, null))
  })

  router.post('/r22-pre-application-minimum-age-answer', function (req, res) {
    res.redirect(r22NextPreApplicationPage(req.session.data, 'age'))
  })

  router.post('/r22-pre-application-licence-answer', function (req, res) {
    res.redirect(r22NextPreApplicationPage(req.session.data, 'licence'))
  })

  router.post('/r22-pre-application-distance-answer', function (req, res) {
    res.redirect(r22NextPreApplicationPage(req.session.data, 'distance'))
  })

  // ROUTES FOR R23 create an opportunity journey

  router.post('/r23-contact-details-answer', function (req, res) {

    // Get the answer from session data
    const r23contactDetails = req.session.data['r9-contact-details']

    if (r23contactDetails === 'no') {
      res.redirect('/r23/questions/contact-details-change')
    } else {
      req.session.data['r23-task-contact-complete'] = 'true'
      res.redirect('/r23/questions/choose-search-filters')
    }
  })

  router.post('/r23-receive-applications-answer', function (req, res) {

    res.redirect('/r23/questions/alt-closing-date')
  })

  router.post('/r23-closing-date-answer', function (req, res) {

    // Get the answer from session data
    const r23closingDate = req.session.data['r9-closing-date']

    if (r23closingDate === 'yes') {
      res.redirect('/r23/questions/alt-closing-date-answer')
    } else {
      req.session.data['r23-task-closing-date-complete'] = 'true'
      res.redirect('/r23/questions/email-updates')
    }
  })

  // choose address - if "the address is not listed here"

  router.post('/r23-choose-address-answer', function (req, res) {

    // Get the answer from session data
    const r23chooseAddress = req.session.data['r9-choose-address']

    if (r23chooseAddress === 'not-listed') {
      res.redirect('/r23/questions/manual-address')
    } else {
      res.redirect('/r23/questions/another-location')
    }
  })

  // add another location - if "answer is yes"

  router.post('/r23-another-location-answer', function (req, res) {

    // Get the answer from session data
    const r23anotherLocation = req.session.data['r9-another-location']

    if (r23anotherLocation === 'yes') {
      res.redirect('/r23/questions/address')
    } else {
      res.redirect('/r23/questions/check-location')
    }
  })

  // ROUTES FOR R23 email updates (post-UR iteration Aug 2026: checkboxes for
  // per-application, weekly summary, both, or the exclusive No email updates).
  // No email updates completes the task; any yes goes on to choose who receives them

  router.post('/r23-email-updates-answer', function (req, res) {

    let selected = req.session.data['r23-email-updates'] || []
    if (!Array.isArray(selected)) {
      selected = [selected]
    }

    if (selected.length && selected.every((value) => value === 'No email updates')) {
      req.session.data['r23-task-email-complete'] = 'true'
      res.redirect('/r23/task-list')
    } else {
      res.redirect('/r23/questions/email-updates-answer')
    }
  })

  // Who will receive email updates: the email address is stored as the value;
  // "Email address not listed" goes to manual entry
  router.post('/r23-email-recipient-answer', function (req, res) {

    if (req.session.data['r23-email-recipient'] === 'Email address not listed') {
      res.redirect('/r23/questions/email-updates-manual-input')
    } else {
      res.redirect('/r23/questions/email-details')
    }
  })

  // Is this the correct email address: No goes back to choose someone else
  router.post('/r23-email-check-answer', function (req, res) {

    if (req.session.data['r23-email-check'] === 'No, I want to choose someone else') {
      res.redirect('/r23/questions/email-updates-answer')
    } else {
      req.session.data['r23-task-email-complete'] = 'true'
      res.redirect('/r23/task-list')
    }
  })

  // ROUTES FOR R23 pre-application questions

  // the distance question only applies to fixed locations. With no location
  // answer in the session (stakeholders clicking through) it stays available
  function r23DistanceQuestionAllowed(data) {
    return !['area', 'location-larger-area'].includes(data['r9-location'])
  }

  // location answer: varying locations or remote drops any stored distance
  // selection so the check answers page and volunteer side follow suit
  router.post('/r23-location-answer', function (req, res) {
    const data = req.session.data
    if (!r23DistanceQuestionAllowed(data)) {
      let selected = data['r23-pre-application-questions']
      if (selected !== undefined) {
        if (!Array.isArray(selected)) {
          selected = [selected]
        }
        data['r23-pre-application-questions'] = selected.filter((question) => question !== 'distance')
      }
    }
    res.redirect('/r23/questions/availability')
  })

  // work out the next selected question page, or receive applications (next
  // task in Select application settings) if none are left
  function r23NextPreApplicationPage(data, current) {

    let selected = data['r23-pre-application-questions'] || []
    if (!Array.isArray(selected)) {
      selected = [selected]
    }
    if (!r23DistanceQuestionAllowed(data)) {
      selected = selected.filter((question) => question !== 'distance')
    }

    const order = ['age', 'licence', 'distance']
    const pages = {
      'age': '/r23/questions/pre-application-minimum-age',
      'licence': '/r23/questions/pre-application-licence',
      'distance': '/r23/questions/pre-application-distance'
    }

    for (const question of order.slice(order.indexOf(current) + 1)) {
      if (selected.includes(question)) {
        return pages[question]
      }
    }
    data['r23-pre-application-complete'] = 'true'
    return '/r23/questions/recieve-applications'
  }

  router.post('/r23-select-pre-application-questions-answer', function (req, res) {
    res.redirect(r23NextPreApplicationPage(req.session.data, null))
  })

  router.post('/r23-pre-application-minimum-age-answer', function (req, res) {
    res.redirect(r23NextPreApplicationPage(req.session.data, 'age'))
  })

  router.post('/r23-pre-application-licence-answer', function (req, res) {
    res.redirect(r23NextPreApplicationPage(req.session.data, 'licence'))
  })

  router.post('/r23-pre-application-distance-answer', function (req, res) {
    res.redirect(r23NextPreApplicationPage(req.session.data, 'distance'))
  })

  // ROUTES FOR R24 create an opportunity journey

  // RETURN TO THE RIGHT PLACE. The question pages are shared by three journeys
  // (new listing, edit a live listing, reuse a listing), each with its own task list.
  // r24-journey is the task list the recruiter is working from.
  // r24-return-to is where a single task goes back to once it is saved or Go back is
  // clicked: check your answers when it was opened from a Change link, or the edit or
  // reuse task list. A new listing has none, so its questions run on one after another.
  // r24-return-start is the page that task was opened on.
  const r24NewTaskList = '/r24/task-list'
  const r24EditTaskList = '/r24/edit-task-list'
  const r24ReuseTaskList = '/r24/manage-listing/reuse-listing-task-list'
  const r24TaskLists = [r24NewTaskList, r24EditTaskList, r24ReuseTaskList]
  const r24CheckListing = '/r24/questions/check-listing'

  // the question pages that make up one task
  const r24TaskPages = [
    ['new-name'],
    ['summary'],
    ['opportunity-description'],
    ['looking-for'],
    ['overview-process'],
    ['support-volunteers'],
    ['location'],
    ['check-location-area-name'],
    ['check-location-radius'],
    ['location-larger-area', 'choose-address-larger-area', 'manual-address-larger-area', 'manual-address'],
    ['availability'],
    ['contact-details', 'contact-details-change'],
    ['choose-search-filters'],
    ['tags'],
    ['choose-accessible-filters'],
    ['select-pre-application-questions', 'pre-application-minimum-age', 'pre-application-licence', 'pre-application-distance'],
    ['recieve-applications'],
    ['review-questions'],
    ['alt-closing-date', 'alt-closing-date-answer'],
    ['email-updates', 'change-email-updates', 'email-updates-answer', 'email-details', 'email-updates-manual-input', 'email-details-manual-confirm-2']
  ].map((pages) => pages.map((page) => `/r24/questions/${page}`))

  router.use('/r24', function (req, res, next) {
    const data = req.session.data
    const page = (req.baseUrl + req.path).replace(/\/$/, '')
    const isTaskList = r24TaskLists.includes(page)
    const isQuestion = page.startsWith('/r24/questions/') && page !== r24CheckListing

    if (!isTaskList && !isQuestion && page !== r24CheckListing) {
      return next()
    }

    // The kit has already copied session data into res.locals.data for this request, so update both
    const setData = (key, value) => {
      if (value === undefined) {
        delete data[key]
        delete res.locals.data[key]
      } else {
        data[key] = value
        res.locals.data[key] = value
      }
    }
    const finishTask = () => {
      setData('r24-return-to', undefined)
      setData('r24-return-start', undefined)
    }

    const from = (req.get('Referer') || '').replace(/^https?:\/\/[^/]+/, '').split(/[?#]/)[0].replace(/\/$/, '')
    const returnTo = data['r24-return-to']
    const openTask = r24TaskPages.find((pages) => pages.includes(data['r24-return-start'])) || []
    const saveForLater = Object.keys(req.query).some((key) => key.endsWith('-in-progress'))

    // leaving the open task (saved, or Go back from its first page)
    if (returnTo && page !== returnTo && openTask.includes(from) && !openTask.includes(page) && !saveForLater) {
      return res.redirect(returnTo)
    }

    // "Enter a different email address" was picked but no address was given
    if (!isQuestion && data['r24-email-recipient'] === 'Email address not listed') {
      setData('r24-email-recipient', undefined)
    }

    if (isTaskList) {
      finishTask()

      // the shared pages all link to /r24/task-list, so send edit and reuse to their own one
      const fromSharedPage = /^\/r24\/(questions|errors)\//.test(from) || ['/r24/preview', '/r24/are-you-sure-delete'].includes(from)
      const journey = data['r24-journey']
      if (page === r24NewTaskList && fromSharedPage && journey && journey !== r24NewTaskList) {
        return res.redirect(journey)
      }
      setData('r24-journey', page)

      // starting to reuse a listing: application settings begin as not started
      if (from === '/r24/manage-listing/reuse-listing-interstitial') {
        setData('r24-pre-application-complete', undefined)
        for (const task of ['pre-application', 'receive', 'closing-date', 'email']) {
          setData(`r24-task-${task}-complete`, undefined)
          setData(`r24-task-${task}-in-progress`, undefined)
        }
      }
      return next()
    }

    if (page === r24CheckListing) {
      finishTask()
      // opened from anywhere else in R24 (such as a draft) it belongs to a new listing
      if (from.startsWith('/r24/') && !from.startsWith('/r24/questions/') && from !== '/r24/preview' && !r24TaskLists.includes(from)) {
        setData('r24-journey', r24NewTaskList)
      }
      return next()
    }

    const startsTask = r24TaskPages.some((pages) => pages.includes(page))
    if (startsTask && [r24CheckListing, r24EditTaskList, r24ReuseTaskList].includes(from)) {
      setData('r24-return-to', from)
      setData('r24-return-start', page)
    } else if (!openTask.includes(from)) {
      finishTask()
    }

    // email updates are turned off, so there are no settings to keep
    if (page === '/r24/questions/change-email-updates' && data['r24-email-updates'] === 'No') {
      return res.redirect('/r24/questions/email-updates')
    }

    next()
  })

  router.post('/r24-contact-details-answer', function (req, res) {

    // Get the answer from session data
    const r24contactDetails = req.session.data['r9-contact-details']

    if (r24contactDetails === 'no') {
      res.redirect('/r24/questions/contact-details-change')
    } else {
      req.session.data['r24-task-contact-complete'] = 'true'
      res.redirect('/r24/questions/choose-search-filters')
    }
  })

  router.post('/r24-receive-applications-answer', function (req, res) {

    res.redirect('/r24/questions/alt-closing-date')
  })

  router.post('/r24-closing-date-answer', function (req, res) {

    // Get the answer from session data
    const r24closingDate = req.session.data['r9-closing-date']

    if (r24closingDate === 'yes') {
      res.redirect('/r24/questions/alt-closing-date-answer')
    } else {
      req.session.data['r24-task-closing-date-complete'] = 'true'
      res.redirect('/r24/questions/email-updates')
    }
  })

  // choose address - if "the address is not listed here"

  router.post('/r24-choose-address-answer', function (req, res) {

    // Get the answer from session data
    const r24chooseAddress = req.session.data['r9-choose-address']

    if (r24chooseAddress === 'not-listed') {
      res.redirect('/r24/questions/manual-address')
    } else {
      res.redirect('/r24/questions/another-location')
    }
  })

  // add another location - if "answer is yes"

  router.post('/r24-another-location-answer', function (req, res) {

    // Get the answer from session data
    const r24anotherLocation = req.session.data['r9-another-location']

    if (r24anotherLocation === 'yes') {
      res.redirect('/r24/questions/address')
    } else {
      res.redirect('/r24/questions/check-location')
    }
  })

  // ROUTES FOR R24 email updates (weekly only for J19, Dec 2026: Yes or No radios
  // as on the Miro flow). No completes the task; Yes goes on to choose who receives them

  router.post('/r24-email-updates-answer', function (req, res) {

    // a new answer here replaces any earlier keep the same settings answer
    delete req.session.data['r24-change-email-updates']

    let selected = req.session.data['r24-email-updates'] || []
    if (!Array.isArray(selected)) {
      selected = [selected]
    }

    if (selected.length && selected.every((value) => value === 'No')) {
      req.session.data['r24-task-email-complete'] = 'true'
      res.redirect('/r24/task-list')
    } else {
      res.redirect('/r24/questions/email-updates-answer')
    }
  })

  // Who will receive email updates: the email address is stored as the value;
  // "Email address not listed" goes to manual entry
  router.post('/r24-email-recipient-answer', function (req, res) {

    if (req.session.data['r24-email-recipient'] === 'Email address not listed') {
      res.redirect('/r24/questions/email-updates-manual-input')
    } else {
      res.redirect('/r24/questions/email-details')
    }
  })

  // Is this the correct email address: No goes back to choose someone else
  // (listed address) or to enter the address again (address not listed)
  // Yes finishes the task; /r24/task-list sends edit, reuse and Change links on to the right place
  function r24EmailCheckAnswer(noPage) {
    return function (req, res) {

      if (req.session.data['r24-email-check'] === 'No, I want to choose someone else') {
        res.redirect(noPage)
      } else {
        delete req.session.data['r24-change-email-updates']
        req.session.data['r24-task-email-complete'] = 'true'
        res.redirect('/r24/task-list')
      }
    }
  }

  router.post('/r24-email-check-answer', r24EmailCheckAnswer('/r24/questions/email-updates-answer'))
  router.post('/r24-email-manual-check-answer', r24EmailCheckAnswer('/r24/questions/email-updates-manual-input'))

  // Keep the same settings for email updates (editing or reusing a listing): Yes and
  // Turn off finish the task; choosing a different email address goes through the who
  // will receive pages first
  router.post('/r24-change-email-updates-answer', function (req, res) {

    const answer = req.session.data['r24-change-email-updates']

    if (answer === 'No, I want to choose someone else') {
      res.redirect('/r24/questions/email-updates-answer')
    } else {
      if (answer === 'Turn off email updates') {
        req.session.data['r24-email-updates'] = 'No'
        delete req.session.data['r24-change-email-updates']
      }
      req.session.data['r24-task-email-complete'] = 'true'
      res.redirect('/r24/task-list')
    }
  })

  // ROUTES FOR R24 pre-application questions

  // the distance question only applies to fixed locations. With no location
  // answer in the session (stakeholders clicking through) it stays available
  function r24DistanceQuestionAllowed(data) {
    return !['area', 'location-larger-area'].includes(data['r9-location'])
  }

  // location answer: varying locations or remote drops any stored distance
  // selection so the check answers page and volunteer side follow suit
  router.post('/r24-location-answer', function (req, res) {
    const data = req.session.data
    if (!r24DistanceQuestionAllowed(data)) {
      let selected = data['r24-pre-application-questions']
      if (selected !== undefined) {
        if (!Array.isArray(selected)) {
          selected = [selected]
        }
        data['r24-pre-application-questions'] = selected.filter((question) => question !== 'distance')
      }
    }
    res.redirect('/r24/questions/availability')
  })

  // work out the next selected question page, or receive applications (next
  // task in Select application settings) if none are left
  function r24NextPreApplicationPage(data, current) {

    let selected = data['r24-pre-application-questions'] || []
    if (!Array.isArray(selected)) {
      selected = [selected]
    }
    if (!r24DistanceQuestionAllowed(data)) {
      selected = selected.filter((question) => question !== 'distance')
    }

    const order = ['age', 'licence', 'distance']
    const pages = {
      'age': '/r24/questions/pre-application-minimum-age',
      'licence': '/r24/questions/pre-application-licence',
      'distance': '/r24/questions/pre-application-distance'
    }

    for (const question of order.slice(order.indexOf(current) + 1)) {
      if (selected.includes(question)) {
        return pages[question]
      }
    }
    data['r24-pre-application-complete'] = 'true'
    return '/r24/questions/recieve-applications'
  }

  router.post('/r24-select-pre-application-questions-answer', function (req, res) {
    res.redirect(r24NextPreApplicationPage(req.session.data, null))
  })

  router.post('/r24-pre-application-minimum-age-answer', function (req, res) {
    res.redirect(r24NextPreApplicationPage(req.session.data, 'age'))
  })

  router.post('/r24-pre-application-licence-answer', function (req, res) {
    res.redirect(r24NextPreApplicationPage(req.session.data, 'licence'))
  })

  router.post('/r24-pre-application-distance-answer', function (req, res) {
    res.redirect(r24NextPreApplicationPage(req.session.data, 'distance'))
  })

  // ROUTES FOR R12 recruiter email selection for email updates

  router.post('/r12/questions/email-details', function (req, res) {

    // Get the answer from session data
    const recruiterEmail = req.session.data['recruiterEmail']
  
    if (recruiterEmail === 'Email address not listed') {
      res.redirect('/r12/questions/email-updates-manual-input')
    } else {
      res.redirect('/r12/questions/email-details')
    }
  })  


  // ROUTES FOR R12 deactivate user

  router.post('r12-deactivate-user-v2', function (req, res) {

    // Get the answer from session data
    const recruiterDeactivate = req.session.data['recruiterDeactivate']
  
    if (recruiterDeactivate === 'No') {
      res.redirect('/r12/user-management/recruiter-user-2')
    } else {
      res.redirect('/r12/user-management/deactivate-user-confirmation')
    }
  })  

  
  // ROUTES FOR R12 radio buttons for change email updates 

  router.post('/r12/questions/change-email-updates', function (req, res) {

    // Get the answer from session data
    const recruiterChange = req.session.data['recruiterChange']
  
    if (recruiterChange === 'No, I want to choose someone else') {
      res.redirect('/r12/questions/email-updates-answer')
    } else {
      res.redirect('/r12/task-list-email-completed')
    }
  })


  // ROUTES FOR R13 radio buttons for 'do you want to set up email notifications'

  router.post('/r13/questions/email-updates-answer', function (req, res) {
    const emailUpdates = req.session.data['r13-email-updates']
  
    if (emailUpdates === 'No, I do not want to set up email notifications') {
      // If user selects No, jump to the task list
      res.redirect('/r13/task-list-email-completed')
    } else {
      // If user selects Yes, go to the next question
      res.redirect('/r13/questions/email-updates-answer')
    }
  })


  // ROUTES FOR R13 radio buttons for 'who will receive email notifications?'

  router.post('/r13/questions/email-details', function (req, res) {
    const emailUpdates = req.session.data['r13-email-updates']
  
    if (emailUpdates === 'Email address not listed') {
      
      res.redirect('/r13/questions/email-updates-manual-input')
    } else {
      
      res.redirect('/r13/questions/email-details')
    }
  })


  // ROUTES FOR R13 radio buttons for ''

  router.post('/r13/questions/email-details', function (req, res) {
    const emailUpdates = req.session.data['r12-email-details']
  
    if (emailUpdates === 'No') {
      
      res.redirect('/r13/questions/email-updates-answer')
    } else {
      
      res.redirect('/r13/task-list-email-completed')
    }
  })


  // ROUTES FOR R13 radio buttons for 'choose someone else'

  router.post('/r13/task-list-email-completed', function (req, res) {
    const emailUpdates = req.session.data['r13-email-check']
  
    if (emailUpdates === 'No, I want to choose someone else') {
      
      res.redirect('/r13/questions/email-updates-answer')
    } else {
      
      res.redirect('/r13/task-list-email-completed')
    }
  })


  // ROUTES FOR R13 radio buttons for 'choose someone else person2'

  router.post('/r13/confirm-arjun-details', function (req, res) {
    const emailUpdates = req.session.data['r13-email-2-check']
  
    if (emailUpdates === 'No, I want to choose someone else') {
      
      res.redirect('/r13/questions/email-updates-answer')
    } else {
      
      res.redirect('/r13/task-list-email-completed')
    }
  })


  
  // ROUTES FOR R13 radio buttons for 'edit email settings'

  router.post('/r13/task-list-email-completed-post-edit', function (req, res) {
    const emailUpdates = req.session.data['r13-edit-email']
  
    if (emailUpdates === 'No, I want to choose someone else') {
      
      res.redirect('/r13/questions/email-updates-answer')
    } else {
      
      res.redirect('/r13/task-list-email-completed')
    }
  })

  // ROUTES FOR: deactivate user journey (for all versions)

// 1. FOR DEACTIVATE FRED
router.post('/:version/user-management/deactivate-user-confirmation', function (req, res) {
  const version = req.params.version
  const sessionKey = `${version}-deactivate-user-v2`
  const deactivateFred = req.session.data[sessionKey]

  if (deactivateFred === 'no') {
    res.redirect(`/${version}/user-management/manage-users`)
  } else if (deactivateFred === 'yes') {
    res.redirect(`/${version}/user-management/deactivate-user-confirmation`)
  } else {
    res.redirect(`/${version}/user-management/deactivate-user-v2`)
  }
})

// 2. FOR CHANGE SUPERVISOR
router.post('/:version/user-management/check-change-role-superuser', function (req, res) {
  const version = req.params.version
  const sessionKey = `${version}-change-role`
  const emailUpdates = req.session.data[sessionKey]

  if (emailUpdates === 'Recruiter') {
    res.redirect(`/${version}/user-management/change-role-recruiter`)
  } else {
    res.redirect(`/${version}/user-management/check-change-role-superuser`)
  }
})

// 3. FOR DEACTIVATE EMMA
router.post('/:version/user-management/deactivate-superuser-error', function (req, res) {
  const version = req.params.version
  const sessionKey = `${version}-deactivate-user-EP`
  const deactivateEmma = req.session.data[sessionKey]

  if (deactivateEmma === 'no') {
    res.redirect(`/${version}/user-management/manage-users-confirm`)
  } else if (deactivateEmma === 'yes') {
    res.redirect(`/${version}/user-management/deactivate-superuser-error`)
  } else {
    res.redirect(`/${version}/user-management/deactivate-user-EP`)
  }
})



  // ROUTES FOR V13 support questions

  router.post('/v13/application/additional-support-v2a', function (req, res) {
    const deactivateEmma = req.session.data['v13-additional-support-v2']
  
    if (deactivateEmma === 'yes') {
      res.redirect('/v13/application/additional-support')
    } else if (deactivateEmma === 'no') {
      res.redirect('/v13/application/motivations')
    } else {
      // Handle the case where no selection was made (e.g., reload page)
      res.redirect('/v13/application/additional-support-v2a')
    }
  })

  // ROUTES FOR V16 support questions

  router.post('/v16/application/additional-support-a', function (req, res) {
    const needSupport = req.session.data['v16-additional-support-a']
  
    if (needSupport === 'yes') {
      res.redirect('/v16/application/additional-support-b')
    } else if (needSupport === 'no') {
      res.redirect('/v16/application/motivations')
    } else {
      // Handle the case where no selection was made (e.g., reload page)
      res.redirect('/v16/application/additional-support-a')
    }
  })


  // ROUTES FOR V16 equality questions

  router.post('/v16/application/equality-mid-flow', function (req, res) {
    const equalityInflow = req.session.data['v16-equality-mid-flow']
  
    if (equalityInflow === 'yes') {
      res.redirect('/v16/edi/dob')
    } else if (equalityInflow === 'no') {
      res.redirect('/v16/application/check')
    } else {
      // Handle the case where no selection was made (e.g., reload page)
      res.redirect('/v16/application/equality-mid-flow')
    }
  })

  // ROUTES FOR V19 support questions

  router.post('/v19/application/additional-support-a', function (req, res) {
    const needSupport = req.session.data['v19-additional-support-a']
  
    if (needSupport === 'yes') {
      res.redirect('/v19/application/additional-support-b')
    } else if (needSupport === 'no') {
      res.redirect('/v19/application/motivations')
    } else {
      // Handle the case where no selection was made (e.g., reload page)
      res.redirect('/v19/application/additional-support-a')
    }
  })

  
  // ROUTES FOR V19 equality questions

  router.post('/v19/application/equality-mid-flow', function (req, res) {
    const equalityInflow = req.session.data['v19-equality-mid-flow']
  
    if (equalityInflow === 'yes') {
      res.redirect('/v19/edi/dob')
    } else if (equalityInflow === 'no') {
      res.redirect('/v19/application/check')
    } else {
      // Handle the case where no selection was made (e.g., reload page)
      res.redirect('/v19/application/equality-mid-flow')
    }
  })


  // Route for R17 MFA selection
router.post('/r17/set-up-auth', function (req, res) {
  
  // Get the value from the radio buttons
  const mfaMethod = req.session.data['mfaMethod']

  if (mfaMethod === 'email') {
    res.redirect('/r17/email-code')
  } else if (mfaMethod === 'text') {
    res.redirect('/r17/sms-code')
  } else if (mfaMethod === 'app') {
    res.redirect('/r17/auth-app-set-up')
  } else {
    // Optional: send back to the same page if nothing is selected
    res.redirect('/r17/set-up-auth')
  }

})

// Route for R17 MFA app y/n
router.post('/r17/auth-app-router', function (req, res) {
  
  const hasApp = req.session.data['hasApp']

  if (hasApp === 'yes') {
    // User already has the app, go to the code entry page
    res.redirect('/r17/auth-code')
  } else if (hasApp === 'no') {
    // User doesn't have the app, go to the setup/QR code page
    res.redirect('/r17/add-auth-app')
  } else {
    // Fallback if they click continue without selecting an option
    res.redirect('/r17/add-auth-app')
  }

})


// Route for R17 MFA selection EU
router.post('/r17/set-up-auth-EU', function (req, res) {
  
  // Get the value from the radio buttons
  const mfaMethod = req.session.data['mfaMethod']

  if (mfaMethod === 'email') {
    res.redirect('/r17/email-code-EU')
  } else if (mfaMethod === 'text') {
    res.redirect('/r17/sms-code-EU')
  } else if (mfaMethod === 'app') {
    res.redirect('/r17/auth-code-EU')
  } else {
    // Optional: send back to the same page if nothing is selected
    res.redirect('/r17/set-up-auth')
  }

})


// Route for R18 MFA selection
router.post('/r18/set-up-auth', function (req, res) {
  
  // Get the value from the radio buttons
  const mfaMethod = req.session.data['mfaMethod']

  if (mfaMethod === 'email') {
    res.redirect('/r18/email-code')
  } else if (mfaMethod === 'text') {
    res.redirect('/r18/sms-code')
  } else if (mfaMethod === 'app') {
    res.redirect('/r18/auth-app-set-up')
  } else {
    // Optional: send back to the same page if nothing is selected
    res.redirect('/r18/set-up-auth')
  }

})

// Route for R18 MFA app y/n
router.post('/r18/auth-app-router', function (req, res) {
  
  const hasApp = req.session.data['hasApp']

  if (hasApp === 'yes') {
    // User already has the app, go to the code entry page
    res.redirect('/r18/auth-code')
  } else if (hasApp === 'no') {
    // User doesn't have the app, go to the setup/QR code page
    res.redirect('/r18/add-auth-app')
  } else {
    // Fallback if they click continue without selecting an option
    res.redirect('/r18/add-auth-app')
  }

})


// Route for R18 MFA selection EU
router.post('/r18/set-up-auth-EU', function (req, res) {
  
  // Get the value from the radio buttons
  const mfaMethod = req.session.data['mfaMethod']

  if (mfaMethod === 'email') {
    res.redirect('/r18/email-code-EU')
  } else if (mfaMethod === 'text') {
    res.redirect('/r18/sms-code-EU')
  } else if (mfaMethod === 'app') {
    res.redirect('/r18/auth-code-EU')
  } else {
    // Optional: send back to the same page if nothing is selected
    res.redirect('/r18/set-up-auth')
  }

})


// ROUTES FOR R21 MFA (baselined from r18, session keys prefixed r21-)

// Route for R21 sign in (new user)
// Clears any MFA answers left in the session by an earlier journey, so the choose method page is always shown
// Not /r21/sign-in itself: create-password and forgot-password-new-password post there to reach the sign-in page
router.post('/r21/sign-in-router', function (req, res) {

  delete req.session.data['r21-mfa-method']
  delete req.session.data['r21-has-app']

  res.redirect('/r21/set-up-auth')

})

// Route for R21 MFA selection
router.post('/r21/set-up-auth', function (req, res) {

  const mfaMethod = req.session.data['r21-mfa-method']

  if (mfaMethod === 'email') {
    res.redirect('/r21/email-code')
  } else if (mfaMethod === 'text') {
    res.redirect('/r21/sms-code')
  } else if (mfaMethod === 'app') {
    res.redirect('/r21/auth-app-set-up')
  } else {
    res.redirect('/r21/set-up-auth')
  }

})

// Route for R21 MFA app y/n
// New users always go via the QR page, whether or not they already have an authenticator app
router.post('/r21/auth-app-router', function (req, res) {

  res.redirect('/r21/add-auth-app')

})

// Route for R21 sign in EU
// Clears any MFA answers left in the session by an earlier journey, so the choose method page is always shown
router.post('/r21/sign-in-EU', function (req, res) {

  delete req.session.data['r21-mfa-method']
  delete req.session.data['r21-has-app']

  res.redirect('/r21/set-up-auth-EU')

})

// Route for R21 MFA selection EU
// r21-app-registered=yes (set from the dev index) = existing user already registered to use an authenticator app
// on NHS Volunteering, so the "Do you have an authenticator app?" page is skipped and they go straight to enter the code
router.post('/r21/set-up-auth-EU', function (req, res) {

  const mfaMethod = req.session.data['r21-mfa-method']
  const appRegistered = req.session.data['r21-app-registered']

  if (mfaMethod === 'email') {
    res.redirect('/r21/email-code-EU')
  } else if (mfaMethod === 'text') {
    res.redirect('/r21/sms-code-EU')
  } else if (mfaMethod === 'app' && appRegistered === 'yes') {
    res.redirect('/r21/auth-code-EU')
  } else if (mfaMethod === 'app') {
    res.redirect('/r21/auth-app-set-up-EU')
  } else {
    res.redirect('/r21/set-up-auth-EU')
  }

})

// Route for R21 MFA app y/n EU
// "yes" = Azure system validation check passes (NHSV already set up in app), so the QR page is skipped
router.post('/r21/auth-app-router-EU', function (req, res) {

  const hasApp = req.session.data['r21-has-app']

  if (hasApp === 'yes') {
    res.redirect('/r21/auth-code-EU')
  } else if (hasApp === 'no') {
    res.redirect('/r21/add-auth-app-EU')
  } else {
    res.redirect('/r21/add-auth-app-EU')
  }

})


// ROUTES FOR R21 H7 ADMIN JOURNEYS (session keys r21-admin- for onboarding, r21-team- for add a team member)
// Change links on check your answers add r21-admin-return / r21-team-return = check-answers to the URL,
// so Continue on the question goes straight back to check your answers.

const r21AdminKeys = ['r21-admin-action', 'r21-admin-organisation', 'r21-admin-full-name', 'r21-admin-email-address', 'r21-admin-email-address-confirmed', 'r21-admin-mobile-number', 'r21-admin-phone-number', 'r21-admin-return']
const r21TeamKeys = ['r21-team-full-name', 'r21-team-email-address', 'r21-team-email-address-confirmed', 'r21-team-mobile-number', 'r21-team-phone-number', 'r21-team-role', 'r21-team-return', 'r21-team-added']

// Only the onboarding route is built, so every option continues to it
router.post('/r21/admin/onboard/what-would-you-like-to-do', function (req, res) {
  res.redirect('/r21/admin/onboard/register-organisation')
})

router.post('/r21/admin/onboard/register-organisation', function (req, res) {
  if (req.session.data['r21-admin-return'] === 'check-answers') {
    delete req.session.data['r21-admin-return']
    res.redirect('/r21/admin/onboard/check-answers')
  } else {
    res.redirect('/r21/admin/onboard/enter-details')
  }
})

router.post('/r21/admin/onboard/enter-details', function (req, res) {
  delete req.session.data['r21-admin-return']
  res.redirect('/r21/admin/onboard/check-answers')
})

router.post('/r21/admin/onboard/check-answers', function (req, res) {
  res.redirect('/r21/admin/onboard/registration-complete')
})

// "Register another organisation" on registration complete: clear the answers and start again
router.get('/r21/admin/onboard/start-again', function (req, res) {
  r21AdminKeys.forEach(function (key) { delete req.session.data[key] })
  res.redirect('/r21/admin/onboard/register-organisation')
})

// "Add team member" on the organisation page: clear the last team member's answers (keeps anyone already added on the page)
router.post('/r21/admin/add-team-member/organisation', function (req, res) {
  r21TeamKeys.filter(function (key) { return key !== 'r21-team-added' }).forEach(function (key) { delete req.session.data[key] })
  res.redirect('/r21/admin/add-team-member/enter-details')
})

router.post('/r21/admin/add-team-member/enter-details', function (req, res) {
  if (req.session.data['r21-team-return'] === 'check-answers') {
    delete req.session.data['r21-team-return']
    res.redirect('/r21/admin/add-team-member/check-answers')
  } else {
    res.redirect('/r21/admin/add-team-member/permissions')
  }
})

router.post('/r21/admin/add-team-member/permissions', function (req, res) {
  delete req.session.data['r21-team-return']
  res.redirect('/r21/admin/add-team-member/check-answers')
})

router.post('/r21/admin/add-team-member/check-answers', function (req, res) {
  req.session.data['r21-team-added'] = 'yes'
  res.redirect('/r21/admin/add-team-member/organisation')
})

// Index entry links: start each admin journey with no answers saved
router.get('/r21/admin/onboard/start', function (req, res) {
  r21AdminKeys.forEach(function (key) { delete req.session.data[key] })
  res.redirect('/r21/admin/onboard/what-would-you-like-to-do')
})

router.get('/r21/admin/add-team-member/start', function (req, res) {
  r21TeamKeys.forEach(function (key) { delete req.session.data[key] })
  res.redirect('/r21/admin/add-team-member/organisation')
})


// ROUTES FOR V24 support questions

router.post('/v24/application/additional-support-a', function (req, res) {
  const needSupport = req.session.data['v24-additional-support-a']

  if (needSupport === 'yes') {
    res.redirect('/v24/application/additional-support-b')
  } else if (needSupport === 'no') {
    res.redirect('/v24/application/motivations')
  } else {
    // Handle the case where no selection was made (e.g., reload page)
    res.redirect('/v24/application/additional-support-a')
  }
})


// ROUTES FOR V24 equality questions

router.post('/v24/application/equality-mid-flow', function (req, res) {
  const equalityInflow = req.session.data['v24-equality-mid-flow']

  if (equalityInflow === 'yes') {
    res.redirect('/v24/edi/dob')
  } else if (equalityInflow === 'no') {
    res.redirect('/v24/application/check')
  } else {
    // Handle the case where no selection was made (e.g., reload page)
    res.redirect('/v24/application/equality-mid-flow')
  }
})


// ROUTES FOR V25 support questions

router.post('/v25/application/additional-support-a', function (req, res) {
  const needSupport = req.session.data['v25-additional-support-a']

  if (needSupport === 'yes') {
    res.redirect('/v25/application/additional-support-b')
  } else if (needSupport === 'no') {
    res.redirect('/v25/application/motivations')
  } else {
    // Handle the case where no selection was made (e.g., reload page)
    res.redirect('/v25/application/additional-support-a')
  }
})


// ROUTES FOR V25 equality questions

router.post('/v25/application/equality-mid-flow', function (req, res) {
  const equalityInflow = req.session.data['v25-equality-mid-flow']

  if (equalityInflow === 'yes') {
    res.redirect('/v25/edi/dob')
  } else if (equalityInflow === 'no') {
    res.redirect('/v25/application/check')
  } else {
    // Handle the case where no selection was made (e.g., reload page)
    res.redirect('/v25/application/equality-mid-flow')
  }
})

// ROUTES FOR V25 results filter panel (K5)
// GET handlers for the Selected filters remove/clear links. Query params are
// prefixed with _ so the kit's auto-store-data middleware ignores them.

router.get('/v25/results/remove-filter', function (req, res) {
  const name = req.query._name
  const value = req.query._value
  // Distance included: a chosen (non-default) distance is removable and falls
  // back to the 5-mile default; the default itself renders as plain text
  const allowed = ['v25-filter-distance', 'v25-filter-setting', 'v25-filter-with', 'v25-filter-type', 'v25-filter-age', 'v25-filter-availability', 'v25-filter-access', 'v25-search-location']

  if (allowed.includes(name)) {
    const current = req.session.data[name]
    if (Array.isArray(current)) {
      req.session.data[name] = current.filter((item) => item !== value)
      if (req.session.data[name].length === 0) {
        delete req.session.data[name]
      }
    } else if (value === undefined || current === value) {
      delete req.session.data[name]
    }
  }

  res.redirect('/v25/results/results')
})

router.get('/v25/results/clear-filters', function (req, res) {
  // Clear resets everything removable, including a chosen distance (which
  // falls back to the 5-mile default)
  const filterKeys = ['v25-filter-distance', 'v25-filter-setting', 'v25-filter-with', 'v25-filter-type', 'v25-filter-age', 'v25-filter-availability', 'v25-filter-access', 'v25-search-location']
  filterKeys.forEach(function (key) {
    delete req.session.data[key]
  })

  res.redirect('/v25/results/results')
})

// V25 results filtering (K5): renders the results page with the opportunity
// list filtered against session filter state. Data: app/data/opportunities.js.
// Logic (agreed 22 Jul 2026): OR within a filter group, AND across groups;
// distance applies to located roles only (remote roles always pass, so a
// remote-only setting filter naturally shows just the remote section);
// sort is closest first; no pagination.

const v25Opportunities = require('./data/opportunities')

router.get('/v25/results/results', function (req, res) {
  const data = req.session.data
  const toArray = (value) => (Array.isArray(value) ? value : (value ? [value] : []))
  const intersects = (a, b) => a.some((item) => b.includes(item))

  const distance = parseFloat(data['v25-filter-distance'] || '5')
  const settings = toArray(data['v25-filter-setting'])
  const audiences = toArray(data['v25-filter-with'])
  const types = toArray(data['v25-filter-type'])
  const age = data['v25-filter-age']
  const availability = toArray(data['v25-filter-availability'])

  // Where the opportunity is based, chosen on the postcode search page.
  // Nothing selected means no preference, so both kinds show
  const searchLocation = toArray(data['v25-search-location'])
  const remoteWanted = !searchLocation.length || searchLocation.includes('remote')
  const inPersonWanted = !searchLocation.length || searchLocation.includes('in-person')

  const matched = v25Opportunities.filter(function (opp) {
    if (opp.locationType === 'remote' && !remoteWanted) return false
    if (opp.locationType !== 'remote' && !inPersonWanted) return false
    if (opp.locationType !== 'remote' && opp.distanceMiles !== null && opp.distanceMiles > distance) return false
    if (settings.length && !intersects(settings, opp.setting)) return false
    if (audiences.length && !intersects(audiences, opp.audiences)) return false
    if (types.length && !intersects(types, opp.types)) return false
    // Age options are 13-17 (specific age) or 18-and-over. Unstated minAge is
    // treated as 18+; 18-and-over matches everything (adults can do 16+ roles too)
    if (age && age !== '18-and-over') {
      const roleMinAge = opp.minAge === null ? 18 : opp.minAge
      if (parseInt(age, 10) < roleMinAge) return false
    }
    // Opportunity data only maps weekday/weekend availability so far; the
    // Morning/Afternoon/Evening options and the accessible features filter are
    // panel-only until those attributes are added to app/data/opportunities.js
    const dayAvailability = availability.filter((value) => ['weekday', 'weekend'].includes(value))
    if (dayAvailability.length && !intersects(dayAvailability, opp.availability)) return false
    return true
  })

  res.render('v25/results/results.html', {
    v25Results: {
      local: matched.filter((o) => o.locationType === 'local').sort((a, b) => a.distanceMiles - b.distanceMiles),
      varied: matched.filter((o) => o.locationType === 'varied'),
      remote: matched.filter((o) => o.locationType === 'remote'),
      count: matched.length,
      miles: data['v25-filter-distance'] || '5'
    }
  })
})

// ROUTES FOR V25 pre-application questions
// Volunteer answers the questions the recruiter selected in the r20
// pre-application task, in the same session. Any "no" stops the application;
// "yes" continues to the next selected question, or the application start
// page once none are left. If the recruiter journey hasn't been done in this
// session, all 3 questions ask with fallback values.

function v25NextPreApplicationPage(data, current) {

  let selected = data['r20-pre-application-questions']
  if (selected === undefined) {
    selected = ['age', 'licence', 'distance']
  }
  if (!Array.isArray(selected)) {
    selected = [selected]
  }

  const order = ['age', 'licence', 'distance']
  const pages = {
    'age': '/v25/pre-application/age',
    'licence': '/v25/pre-application/driving-licence',
    'distance': '/v25/pre-application/distance'
  }

  for (const question of order.slice(order.indexOf(current) + 1)) {
    if (selected.includes(question)) {
      return pages[question]
    }
  }
  return '/v25/application/start'
}

router.post('/v25/pre-application/age', function (req, res) {
  const answer = req.session.data['v25-pre-application-age']

  if (answer === 'yes') {
    res.redirect(v25NextPreApplicationPage(req.session.data, 'age'))
  } else if (answer === 'no') {
    res.redirect('/v25/pre-application/stopped')
  } else {
    // Handle the case where no selection was made (e.g., reload page)
    res.redirect('/v25/pre-application/age')
  }
})

router.post('/v25/pre-application/driving-licence', function (req, res) {
  const answer = req.session.data['v25-pre-application-licence']

  if (answer === 'yes') {
    res.redirect(v25NextPreApplicationPage(req.session.data, 'licence'))
  } else if (answer === 'no') {
    res.redirect('/v25/pre-application/stopped')
  } else {
    // Handle the case where no selection was made (e.g., reload page)
    res.redirect('/v25/pre-application/driving-licence')
  }
})

router.post('/v25/pre-application/distance', function (req, res) {
  const answer = req.session.data['v25-pre-application-distance']

  if (answer === 'yes') {
    res.redirect(v25NextPreApplicationPage(req.session.data, 'distance'))
  } else if (answer === 'no') {
    res.redirect('/v25/pre-application/stopped')
  } else {
    // Handle the case where no selection was made (e.g., reload page)
    res.redirect('/v25/pre-application/distance')
  }
})


// ROUTES FOR V26 support questions

router.post('/v26/application/additional-support-a', function (req, res) {
  const needSupport = req.session.data['v26-additional-support-a']

  if (needSupport === 'yes') {
    res.redirect('/v26/application/additional-support-b')
  } else if (needSupport === 'no') {
    res.redirect('/v26/application/motivations')
  } else {
    // Handle the case where no selection was made (e.g., reload page)
    res.redirect('/v26/application/additional-support-a')
  }
})


// ROUTES FOR V26 equality questions

router.post('/v26/application/equality-mid-flow', function (req, res) {
  const equalityInflow = req.session.data['v26-equality-mid-flow']

  if (equalityInflow === 'yes') {
    res.redirect('/v26/edi/dob')
  } else if (equalityInflow === 'no') {
    res.redirect('/v26/application/check')
  } else {
    // Handle the case where no selection was made (e.g., reload page)
    res.redirect('/v26/application/equality-mid-flow')
  }
})

// ROUTES FOR V26 EDI health conditions branching
// Handlers live on -answer paths, not the page paths: the previous page's form
// posts to the page path, and a handler there would branch on stale session data.
// Only Yes goes on to the day activities question. No and Prefer not to say
// skip straight to ethnic group.

router.post('/v26/edi/health-conditions-answer', function (req, res) {
  const healthConditions = req.session.data['gds-health-conditions']

  if (healthConditions === 'yes') {
    res.redirect('/v26/edi/day-activities')
  } else if (healthConditions) {
    res.redirect('/v26/edi/ethnic-group')
  } else {
    // Handle the case where no selection was made (e.g., reload page)
    res.redirect('/v26/edi/health-conditions')
  }
})

// ROUTES FOR V26 EDI ethnic group branching
// White, Mixed, Asian and Black go to the single dynamic background page, which
// picks its heading and options from gds-ethnic-group in session. Other ethnic
// group has its optional free-text field on the ethnic group page itself (as in
// production), so it skips the background page along with Prefer not to say.

router.post('/v26/edi/ethnic-group-answer', function (req, res) {
  const ethnicGroup = req.session.data['gds-ethnic-group']

  if (ethnicGroup === 'prefer-not-say' || ethnicGroup === 'other-ethnic') {
    res.redirect('/v26/edi/religion')
  } else if (ethnicGroup) {
    res.redirect('/v26/edi/background')
  } else {
    // Handle the case where no selection was made (e.g., reload page)
    res.redirect('/v26/edi/ethnic-group')
  }
})

// ROUTES FOR V26 results filter panel (K5)
// GET handlers for the Selected filters remove/clear links. Query params are
// prefixed with _ so the kit's auto-store-data middleware ignores them.

router.get('/v26/results/remove-filter', function (req, res) {
  const name = req.query._name
  const value = req.query._value
  // Distance included: a chosen (non-default) distance is removable and falls
  // back to the 5-mile default; the default itself renders as plain text
  const allowed = ['v26-filter-distance', 'v26-filter-setting', 'v26-filter-with', 'v26-filter-type', 'v26-filter-age', 'v26-filter-availability', 'v26-filter-access', 'v26-search-location']

  if (allowed.includes(name)) {
    const current = req.session.data[name]
    if (Array.isArray(current)) {
      req.session.data[name] = current.filter((item) => item !== value)
      if (req.session.data[name].length === 0) {
        delete req.session.data[name]
      }
    } else if (value === undefined || current === value) {
      delete req.session.data[name]
    }
  }

  res.redirect('/v26/results/results')
})

router.get('/v26/results/clear-filters', function (req, res) {
  // Clear resets everything removable, including a chosen distance (which
  // falls back to the 5-mile default)
  const filterKeys = ['v26-filter-distance', 'v26-filter-setting', 'v26-filter-with', 'v26-filter-type', 'v26-filter-age', 'v26-filter-availability', 'v26-filter-access', 'v26-search-location']
  filterKeys.forEach(function (key) {
    delete req.session.data[key]
  })

  res.redirect('/v26/results/results')
})

// V26 results filtering (K5): renders the results page with the opportunity
// list filtered against session filter state. Data: app/data/opportunities.js.
// Logic (agreed 22 Jul 2026): OR within a filter group, AND across groups;
// distance applies to located roles only (remote roles always pass, so a
// remote-only setting filter naturally shows just the remote section);
// sort is closest first; no pagination.

const v26Opportunities = require('./data/opportunities-v26')

router.get('/v26/results/results', function (req, res) {
  const data = req.session.data
  const toArray = (value) => (Array.isArray(value) ? value : (value ? [value] : []))
  const intersects = (a, b) => a.some((item) => b.includes(item))

  const distance = parseFloat(data['v26-filter-distance'] || '5')
  const settings = toArray(data['v26-filter-setting'])
  const audiences = toArray(data['v26-filter-with'])
  const types = toArray(data['v26-filter-type'])
  const age = data['v26-filter-age']
  const availability = toArray(data['v26-filter-availability'])

  // Where the opportunity is based, chosen on the postcode search page.
  // Nothing selected means no preference, so both kinds show
  const searchLocation = toArray(data['v26-search-location'])
  const remoteWanted = !searchLocation.length || searchLocation.includes('remote')
  const inPersonWanted = !searchLocation.length || searchLocation.includes('in-person')

  const matched = v26Opportunities.filter(function (opp) {
    if (opp.locationType === 'remote' && !remoteWanted) return false
    if (opp.locationType !== 'remote' && !inPersonWanted) return false
    if (opp.locationType !== 'remote' && opp.distanceMiles !== null && opp.distanceMiles > distance) return false
    if (settings.length && !intersects(settings, opp.setting)) return false
    if (audiences.length && !intersects(audiences, opp.audiences)) return false
    if (types.length && !intersects(types, opp.types)) return false
    // Age options are brackets: 13-15, 16-17 or 18-and-over (post-UR iteration,
    // Aug 2026). Unstated minAge is treated as 18+; a bracket matches when the
    // role's minimum age is at or below the top of the bracket, and 18-and-over
    // matches everything (adults can do 16+ roles too)
    if (age && age !== '18-and-over') {
      const roleMinAge = opp.minAge === null ? 18 : opp.minAge
      const bracketTop = { '13-15': 15, '16-17': 17 }[age] || 0
      if (bracketTop < roleMinAge) return false
    }
    // The accessible features filter is panel-only until that attribute is
    // added to app/data/opportunities-v26.js
    if (availability.length && !intersects(availability, opp.availability)) return false
    return true
  })

  res.render('v26/results/results.html', {
    v26Results: {
      local: matched.filter((o) => o.locationType === 'local').sort((a, b) => a.distanceMiles - b.distanceMiles),
      varied: matched.filter((o) => o.locationType === 'varied'),
      remote: matched.filter((o) => o.locationType === 'remote'),
      count: matched.length,
      miles: data['v26-filter-distance'] || '5'
    }
  })
})

// ROUTES FOR V26 pre-application questions
// Volunteer answers the questions the recruiter selected in the r22
// pre-application task, in the same session. Any "no" stops the application;
// "yes" continues to the next selected question, or the application start
// page once none are left. If the recruiter journey hasn't been done in this
// session, all 3 questions ask with fallback values.

// Which opportunity the volunteer is applying for. The results listing and
// the Apply link on a role profile pass ?v26-opportunity=<id> (auto-stored in
// the session), which sets the caption, title and links back to the profile
// for any opportunity in app/data/opportunities-v26.js, including the ones
// that share a placeholder profile such as role-profile-1. The questions and
// their values come from the recruiter's r22 pre-application task when that
// journey has been done in the same session, for every opportunity. If it
// hasn't, the opportunity's own preApplication values are used; a known
// opportunity without any goes straight to the application, and an unknown
// id (role-profile-2 passes "default") asks all 3 questions with fallback
// values
function v26PreApplication(data) {
  const opp = v26Opportunities.find((o) => o.id === data['v26-opportunity'])
  const own = (opp && opp.preApplication) || null
  const ownDistance = (own && own.distance) || {}

  let selected = data['r22-pre-application-questions']
  if (selected === undefined) {
    if (own) {
      selected = ['age', 'licence', 'distance'].filter((question) => own[question] !== undefined)
    } else if (opp) {
      selected = []
    } else {
      selected = ['age', 'licence', 'distance']
    }
  }
  if (!Array.isArray(selected)) {
    selected = [selected]
  }

  return {
    title: opp ? opp.title : 'Volunteer at St James Hospital',
    caption: opp ? opp.title + ' application' : "Volunteer at St. James' Hospital application",
    profileHref: opp ? opp.href.replace('..', '/v26') : '/v26/volunteering/role-profile-2',
    selected: selected,
    age: data['r22-pre-application-age'] || String((own && own.age) || '18'),
    licenceName: data['r22-pre-application-licence-name'] || (own && own.licence) || 'driving',
    distanceType: data['r22-pre-application-distance-type'],
    distanceMiles: data['r22-pre-application-distance-miles'] || String(ownDistance.miles || '20'),
    distanceMinutes: data['r22-pre-application-distance-minutes'] || '30',
    distancePostcode: data['r22-pre-application-distance-postcode'] || ownDistance.postcode || 'LS9 7TF'
  }
}

router.use(['/v26/pre-application', '/v26/application'], function (req, res, next) {
  res.locals.v26PreApp = v26PreApplication(req.session.data)
  next()
})

// Volunteers only see the pre-application start page when the recruiter
// selected at least one question; "none" (or an empty selection) goes straight
// to the application. An unset selection means the recruiter journey hasn't
// been done, so all 3 questions show
router.get('/v26/pre-application/start', function (req, res, next) {
  const selected = v26PreApplication(req.session.data).selected
  if (!['age', 'licence', 'distance'].some((question) => selected.includes(question))) {
    return res.redirect('/v26/application/start')
  }
  next()
})

function v26NextPreApplicationPage(data, current) {

  const selected = v26PreApplication(data).selected

  const order = ['age', 'licence', 'distance']
  const pages = {
    'age': '/v26/pre-application/age',
    'licence': '/v26/pre-application/driving-licence',
    'distance': '/v26/pre-application/distance'
  }

  for (const question of order.slice(order.indexOf(current) + 1)) {
    if (selected.includes(question)) {
      return pages[question]
    }
  }
  return '/v26/application/start'
}

router.post('/v26/pre-application/age', function (req, res) {
  const answer = req.session.data['v26-pre-application-age']

  if (answer === 'yes') {
    res.redirect(v26NextPreApplicationPage(req.session.data, 'age'))
  } else if (answer === 'no') {
    res.redirect('/v26/pre-application/stopped')
  } else {
    // Handle the case where no selection was made (e.g., reload page)
    res.redirect('/v26/pre-application/age')
  }
})

router.post('/v26/pre-application/driving-licence', function (req, res) {
  const answer = req.session.data['v26-pre-application-licence']

  if (answer === 'yes') {
    res.redirect(v26NextPreApplicationPage(req.session.data, 'licence'))
  } else if (answer === 'no') {
    res.redirect('/v26/pre-application/stopped')
  } else {
    // Handle the case where no selection was made (e.g., reload page)
    res.redirect('/v26/pre-application/driving-licence')
  }
})

router.post('/v26/pre-application/distance', function (req, res) {
  const answer = req.session.data['v26-pre-application-distance']

  if (answer === 'yes') {
    res.redirect(v26NextPreApplicationPage(req.session.data, 'distance'))
  } else if (answer === 'no') {
    res.redirect('/v26/pre-application/stopped')
  } else {
    // Handle the case where no selection was made (e.g., reload page)
    res.redirect('/v26/pre-application/distance')
  }
})


// ROUTES FOR V27 support questions

router.post('/v27/application/additional-support-a', function (req, res) {
  const needSupport = req.session.data['v27-additional-support-a']

  if (needSupport === 'yes') {
    res.redirect('/v27/application/additional-support-b')
  } else if (needSupport === 'no') {
    res.redirect('/v27/application/motivations')
  } else {
    // Handle the case where no selection was made (e.g., reload page)
    res.redirect('/v27/application/additional-support-a')
  }
})


// ROUTES FOR V27 equality questions

router.post('/v27/application/equality-mid-flow', function (req, res) {
  const equalityInflow = req.session.data['v27-equality-mid-flow']

  if (equalityInflow === 'yes') {
    res.redirect('/v27/edi/dob')
  } else if (equalityInflow === 'no') {
    res.redirect('/v27/application/check')
  } else {
    // Handle the case where no selection was made (e.g., reload page)
    res.redirect('/v27/application/equality-mid-flow')
  }
})

// ROUTES FOR V27 EDI health conditions branching
// Handlers live on -answer paths, not the page paths: the previous page's form
// posts to the page path, and a handler there would branch on stale session data.
// Only Yes goes on to the day activities question. No and Prefer not to say
// skip straight to ethnic group.

router.post('/v27/edi/health-conditions-answer', function (req, res) {
  const healthConditions = req.session.data['gds-health-conditions']

  if (healthConditions === 'yes') {
    res.redirect('/v27/edi/day-activities')
  } else if (healthConditions) {
    res.redirect('/v27/edi/ethnic-group')
  } else {
    // Handle the case where no selection was made (e.g., reload page)
    res.redirect('/v27/edi/health-conditions')
  }
})

// ROUTES FOR V27 EDI ethnic group branching
// White, Mixed, Asian and Black go to the single dynamic background page, which
// picks its heading and options from gds-ethnic-group in session. Other ethnic
// group has its optional free-text field on the ethnic group page itself (as in
// production), so it skips the background page along with Prefer not to say.

router.post('/v27/edi/ethnic-group-answer', function (req, res) {
  const ethnicGroup = req.session.data['gds-ethnic-group']

  if (ethnicGroup === 'prefer-not-say' || ethnicGroup === 'other-ethnic') {
    res.redirect('/v27/edi/religion')
  } else if (ethnicGroup) {
    res.redirect('/v27/edi/background')
  } else {
    // Handle the case where no selection was made (e.g., reload page)
    res.redirect('/v27/edi/ethnic-group')
  }
})

// ROUTES FOR V27 results filter panel (K5)
// GET handlers for the Selected filters remove/clear links. Query params are
// prefixed with _ so the kit's auto-store-data middleware ignores them.

router.get('/v27/results/remove-filter', function (req, res) {
  const name = req.query._name
  const value = req.query._value
  // Distance included: a chosen (non-default) distance is removable and falls
  // back to the 5-mile default; the default itself renders as plain text
  const allowed = ['v27-filter-distance', 'v27-filter-setting', 'v27-filter-with', 'v27-filter-type', 'v27-filter-age', 'v27-filter-availability', 'v27-filter-access', 'v27-search-location']

  if (allowed.includes(name)) {
    const current = req.session.data[name]
    if (Array.isArray(current)) {
      req.session.data[name] = current.filter((item) => item !== value)
      if (req.session.data[name].length === 0) {
        delete req.session.data[name]
      }
    } else if (value === undefined || current === value) {
      delete req.session.data[name]
    }
  }

  res.redirect('/v27/results/results')
})

router.get('/v27/results/clear-filters', function (req, res) {
  // Clear resets everything removable, including a chosen distance (which
  // falls back to the 5-mile default)
  const filterKeys = ['v27-filter-distance', 'v27-filter-setting', 'v27-filter-with', 'v27-filter-type', 'v27-filter-age', 'v27-filter-availability', 'v27-filter-access', 'v27-search-location']
  filterKeys.forEach(function (key) {
    delete req.session.data[key]
  })

  res.redirect('/v27/results/results')
})

// V27 results filtering (K5): renders the results page with the opportunity
// list filtered against session filter state. Data: app/data/opportunities.js.
// Logic (agreed 22 Jul 2026): OR within a filter group, AND across groups;
// distance applies to located roles only (remote roles always pass, so a
// remote-only setting filter naturally shows just the remote section);
// sort is closest first; no pagination.

const v27Opportunities = require('./data/opportunities-v27')

// Postcode search unhappy path (postcode-search?_unhappy=true): the search
// returns nothing, so it lands on the results page's own "No results found" state
router.post('/v27-postcode-search-unhappy-path-answer', function (req, res) {
  res.redirect('/v27/results/results?_empty=true')
})

router.get('/v27/results/results', function (req, res) {
  const data = req.session.data
  const toArray = (value) => (Array.isArray(value) ? value : (value ? [value] : []))
  const intersects = (a, b) => a.some((item) => b.includes(item))

  const distance = parseFloat(data['v27-filter-distance'] || '5')
  const settings = toArray(data['v27-filter-setting'])
  const audiences = toArray(data['v27-filter-with'])
  const types = toArray(data['v27-filter-type'])
  const age = data['v27-filter-age']
  const availability = toArray(data['v27-filter-availability'])

  // Where the opportunity is based, chosen on the postcode search page.
  // Nothing selected means no preference, so both kinds show
  const searchLocation = toArray(data['v27-search-location'])
  const remoteWanted = !searchLocation.length || searchLocation.includes('remote')
  const inPersonWanted = !searchLocation.length || searchLocation.includes('in-person')

  // ?_empty=true (unhappy path) forces the zero results state
  const forceEmpty = req.query._empty === 'true'

  const matched = v27Opportunities.filter(function (opp) {
    if (forceEmpty) return false
    if (opp.locationType === 'remote' && !remoteWanted) return false
    if (opp.locationType !== 'remote' && !inPersonWanted) return false
    if (opp.locationType !== 'remote' && opp.distanceMiles !== null && opp.distanceMiles > distance) return false
    if (settings.length && !intersects(settings, opp.setting)) return false
    if (audiences.length && !intersects(audiences, opp.audiences)) return false
    if (types.length && !intersects(types, opp.types)) return false
    // Age options are brackets: 13-15, 16-17 or 18-and-over (post-UR iteration,
    // Aug 2026). Unstated minAge is treated as 18+; a bracket matches when the
    // role's minimum age is at or below the top of the bracket, and 18-and-over
    // matches everything (adults can do 16+ roles too)
    if (age && age !== '18-and-over') {
      const roleMinAge = opp.minAge === null ? 18 : opp.minAge
      const bracketTop = { '13-15': 15, '16-17': 17 }[age] || 0
      if (bracketTop < roleMinAge) return false
    }
    // The accessible features filter is panel-only until that attribute is
    // added to app/data/opportunities-v27.js
    if (availability.length && !intersects(availability, opp.availability)) return false
    return true
  })

  res.render('v27/results/results.html', {
    v27Results: {
      local: matched.filter((o) => o.locationType === 'local').sort((a, b) => a.distanceMiles - b.distanceMiles),
      varied: matched.filter((o) => o.locationType === 'varied'),
      remote: matched.filter((o) => o.locationType === 'remote'),
      count: matched.length,
      miles: data['v27-filter-distance'] || '5'
    }
  })
})

// ROUTES FOR V27 pre-application questions
// Volunteer answers the questions the recruiter selected in the r23
// pre-application task, in the same session. Any "no" stops the application;
// "yes" continues to the next selected question, or the application start
// page once none are left. If the recruiter journey hasn't been done in this
// session, all 3 questions ask with fallback values.

// Which opportunity the volunteer is applying for. The results listing and
// the Apply link on a role profile pass ?v27-opportunity=<id> (auto-stored in
// the session), which sets the caption, title and links back to the profile
// for any opportunity in app/data/opportunities-v27.js, including the ones
// that share a placeholder profile such as role-profile-1. The questions and
// their values come from the recruiter's r23 pre-application task when that
// journey has been done in the same session, for every opportunity. If it
// hasn't, the opportunity's own preApplication values are used; a known
// opportunity without any goes straight to the application, and an unknown
// id (role-profile-2 passes "default") asks all 3 questions with fallback
// values
function v27PreApplication(data) {
  const opp = v27Opportunities.find((o) => o.id === data['v27-opportunity'])
  const own = (opp && opp.preApplication) || null
  const ownDistance = (own && own.distance) || {}

  let selected = data['r23-pre-application-questions']
  if (selected === undefined) {
    if (own) {
      selected = ['age', 'licence', 'distance'].filter((question) => own[question] !== undefined)
    } else if (opp) {
      selected = []
    } else {
      selected = ['age', 'licence', 'distance']
    }
  }
  if (!Array.isArray(selected)) {
    selected = [selected]
  }

  return {
    title: opp ? opp.title : 'Volunteer at St James Hospital',
    caption: opp ? opp.title + ' application' : "Volunteer at St. James' Hospital application",
    profileHref: opp ? opp.href.replace('..', '/v27') : '/v27/volunteering/role-profile-2',
    selected: selected,
    age: data['r23-pre-application-age'] || String((own && own.age) || '18'),
    licenceName: data['r23-pre-application-licence-name'] || (own && own.licence) || 'driving',
    distanceType: data['r23-pre-application-distance-type'],
    distanceMiles: data['r23-pre-application-distance-miles'] || String(ownDistance.miles || '20'),
    distanceMinutes: data['r23-pre-application-distance-minutes'] || '30',
    distancePostcode: data['r23-pre-application-distance-postcode'] || ownDistance.postcode || 'LS9 7TF'
  }
}

router.use(['/v27/pre-application', '/v27/application'], function (req, res, next) {
  res.locals.v27PreApp = v27PreApplication(req.session.data)
  next()
})

// Volunteers only see the pre-application start page when the recruiter
// selected at least one question; "none" (or an empty selection) goes straight
// to the application. An unset selection means the recruiter journey hasn't
// been done, so all 3 questions show
router.get('/v27/pre-application/start', function (req, res, next) {
  const selected = v27PreApplication(req.session.data).selected
  if (!['age', 'licence', 'distance'].some((question) => selected.includes(question))) {
    return res.redirect('/v27/application/start')
  }
  next()
})

function v27NextPreApplicationPage(data, current) {

  const selected = v27PreApplication(data).selected

  const order = ['age', 'licence', 'distance']
  const pages = {
    'age': '/v27/pre-application/age',
    'licence': '/v27/pre-application/driving-licence',
    'distance': '/v27/pre-application/distance'
  }

  for (const question of order.slice(order.indexOf(current) + 1)) {
    if (selected.includes(question)) {
      return pages[question]
    }
  }
  return '/v27/application/start'
}

router.post('/v27/pre-application/age', function (req, res) {
  const answer = req.session.data['v27-pre-application-age']

  if (answer === 'yes') {
    res.redirect(v27NextPreApplicationPage(req.session.data, 'age'))
  } else if (answer === 'no') {
    res.redirect('/v27/pre-application/stopped')
  } else {
    // Handle the case where no selection was made (e.g., reload page)
    res.redirect('/v27/pre-application/age')
  }
})

router.post('/v27/pre-application/driving-licence', function (req, res) {
  const answer = req.session.data['v27-pre-application-licence']

  if (answer === 'yes') {
    res.redirect(v27NextPreApplicationPage(req.session.data, 'licence'))
  } else if (answer === 'no') {
    res.redirect('/v27/pre-application/stopped')
  } else {
    // Handle the case where no selection was made (e.g., reload page)
    res.redirect('/v27/pre-application/driving-licence')
  }
})

router.post('/v27/pre-application/distance', function (req, res) {
  const answer = req.session.data['v27-pre-application-distance']

  if (answer === 'yes') {
    res.redirect(v27NextPreApplicationPage(req.session.data, 'distance'))
  } else if (answer === 'no') {
    res.redirect('/v27/pre-application/stopped')
  } else {
    // Handle the case where no selection was made (e.g., reload page)
    res.redirect('/v27/pre-application/distance')
  }
})

// MANAGE TEAM MEMBER NUMBERS, NAMES AND ROLES (from R22, version taken from the URL so copied releases keep working)
// Each profile page remembers which team member is being edited, which team list it was opened from
// (for its Go back link) and loads their details into the change number, name and permissions journeys.
// Existing team members start with the phone number, name and role their profile showed before; the new team member
// uses the details from the add team member journey. Session keys are prefixed with the release, e.g. r22-um-user-1-mobile.
// Rickie's permissions change returns to the profile page designed for it (rolePage).
const teamMemberNumberKeys = {
  '1': { mobile: 'um-user-1-mobile', phone: 'um-user-1-phone', name: 'um-user-1-name', role: 'um-user-1-role', startPhone: '07555 555 666', startName: 'Emma Pepper', startRole: 'Superuser' },
  '2': { mobile: 'um-user-2-mobile', phone: 'um-user-2-phone', name: 'um-user-2-name', role: 'um-user-2-role', startPhone: '07555 555 555', startName: 'Fred Lettuce', startRole: 'Recruiter' },
  '3': { mobile: 'um-user-3-mobile', phone: 'um-user-3-phone', name: 'um-user-3-name', role: 'um-user-3-role', startPhone: '07555 555 555', startName: 'Rickie Cabbage', startRole: 'Recruiter', rolePage: 'recruiter-user-3-role-change' },
  'new': { mobile: 'mobile-number', phone: 'phone-number', role: 'um-role', startName: 'James Pearson', startRole: 'Superuser' }
}
// Rickie's profile after their permissions change is the same team member, shown as a superuser
teamMemberNumberKeys['3-role-change'] = { ...teamMemberNumberKeys['3'], startRole: 'Superuser' }
const teamListPages = ['manage-users', 'manage-users-confirm', 'manage-users-ricky-su', 'manage-users-rickie-su']

router.get('/:version/user-management/recruiter-user-:id', function (req, res, next) {
  const { version, id } = req.params
  const keys = teamMemberNumberKeys[id]
  const data = req.session.data
  // The kit has already copied session data into res.locals.data for this request, so update both
  const setData = (key, value) => {
    data[key] = value
    res.locals.data[key] = value
  }

  // The change name, number and permissions pages Go back and Submit to whichever profile page they were opened from
  setData(`${version}-um-profile`, `recruiter-user-${id}`)

  if (!keys) {
    return next()
  }

  const mobileKey = `${version}-${keys.mobile}`
  const phoneKey = `${version}-${keys.phone}`

  if (data[phoneKey] === undefined && keys.startPhone) {
    setData(phoneKey, keys.startPhone)
  }

  // Go back returns to whichever team list the profile was opened from; returning from
  // the change number journey keeps the list it was first opened from
  const referrerPage = (req.get('Referer') || '').split('?')[0].split('/').pop()
  if (teamListPages.includes(referrerPage)) {
    setData(`${version}-um-back`, referrerPage)
  }

  setData(`${version}-um-editing`, id)
  setData(`${version}-um-edit-mobile`, data[mobileKey] || '')
  setData(`${version}-um-edit-phone`, data[phoneKey] || '')
  // The change name page starts with the name the profile shows
  setData(`${version}-um-edit-name`, data[keys.name ? `${version}-${keys.name}` : 'bsa-admin-full-name'] || keys.startName)
  // The change permissions page starts with the role the profile shows
  setData(`${version}-um-edit-role`, data[`${version}-${keys.role}`] || keys.startRole)

  next()
})

// Check your answers Submit saves the edited numbers to that team member and returns to their profile
router.post('/:version/user-management/check-change-number-answer', function (req, res) {
  const { version } = req.params
  const data = req.session.data
  const id = data[`${version}-um-editing`]
  const keys = teamMemberNumberKeys[id]

  if (!keys) {
    return res.redirect(`/${version}/user-management/manage-users`)
  }

  data[`${version}-${keys.mobile}`] = data[`${version}-um-edit-mobile`] || ''
  data[`${version}-${keys.phone}`] = data[`${version}-um-edit-phone`] || ''

  res.redirect(`/${version}/user-management/recruiter-user-${id}`)
})

// Check your answers Submit saves the edited name to that team member and returns to their profile.
// The new team member's name is kept in the add team member journey's key.
router.post('/:version/user-management/check-change-name-answer', function (req, res) {
  const { version } = req.params
  const data = req.session.data
  const id = data[`${version}-um-editing`]
  const keys = teamMemberNumberKeys[id]

  if (!keys) {
    return res.redirect(`/${version}/user-management/manage-users`)
  }

  const name = data[`${version}-um-edit-name`]
  if (name) {
    data[keys.name ? `${version}-${keys.name}` : 'bsa-admin-full-name'] = name
  }

  res.redirect(`/${version}/user-management/recruiter-user-${id}`)
})

// Check your answers Submit saves the chosen role to that team member and returns to their profile
router.post('/:version/user-management/check-change-role-answer', function (req, res) {
  const { version } = req.params
  const data = req.session.data
  const id = data[`${version}-um-editing`]
  const keys = teamMemberNumberKeys[id]

  if (!keys) {
    return res.redirect(`/${version}/user-management/manage-users`)
  }

  const role = data[`${version}-um-edit-role`]
  if (role) {
    data[`${version}-${keys.role}`] = role
  }

  res.redirect(`/${version}/user-management/${keys.rolePage || `recruiter-user-${id}`}`)
})

// ADD TEAM MEMBER GO BACK LINKS (from R22, version taken from the URL)
// When a create journey page is opened from a Change link on check your answers, its Go back link
// returns to check your answers; otherwise it uses the page's normal Go back link.
// The first page also remembers which team list Add team member was clicked on, for its Go back link.
const addTeamMemberPages = {
  'new-user-details': 'um-details-back',
  'new-user-select-privilege': 'um-privilege-back'
}

router.get('/:version/user-management/:page', function (req, res, next) {
  const { version, page } = req.params
  const backKey = addTeamMemberPages[page]

  if (!backKey) {
    return next()
  }

  const referrerPage = (req.get('Referer') || '').split('?')[0].split('/').pop()
  const back = referrerPage === 'new-user-check-your-answers' ? 'new-user-check-your-answers' : ''

  if (page === 'new-user-details' && teamListPages.includes(referrerPage)) {
    req.session.data[`${version}-um-back`] = referrerPage
    res.locals.data[`${version}-um-back`] = referrerPage
  }

  req.session.data[`${version}-${backKey}`] = back
  res.locals.data[`${version}-${backKey}`] = back

  next()
})
