<?php
/**
 * Plugin Name: MSUFPA Registration Fields
 * Plugin URI: https://msufpa.com
 * Description: Adds custom registration fields (Name, Phone, Address, Work Company, Work Title, Years at MSU, Position Played, Jersey Number) to the BuddyPress signup form. Activate once — fields are created permanently. You can deactivate/delete this plugin after activation if you want.
 * Version: 1.0.0
 * Author: MSUFPA Dev
 * License: GPL v2 or later
 */

// Prevent direct access
if ( ! defined( 'ABSPATH' ) ) {
    exit;
}

/**
 * On plugin activation, create all BuddyPress profile (XProfile) fields.
 */
function msufpa_create_registration_fields() {

    // Make sure BuddyPress and the XProfile component are available
    if ( ! function_exists( 'bp_is_active' ) || ! bp_is_active( 'xprofile' ) ) {
        // If BuddyPress isn't active yet during activation, hook into bp_init instead
        add_option( 'msufpa_fields_pending', true );
        return;
    }

    msufpa_do_create_fields();
}
register_activation_hook( __FILE__, 'msufpa_create_registration_fields' );

/**
 * Fallback: if BuddyPress wasn't ready during activation, create fields on bp_init.
 */
add_action( 'bp_init', function() {
    if ( get_option( 'msufpa_fields_pending' ) ) {
        msufpa_do_create_fields();
        delete_option( 'msufpa_fields_pending' );
    }
});

/**
 * Actually create the XProfile fields.
 */
function msufpa_do_create_fields() {

    // We need the xprofile functions
    if ( ! function_exists( 'xprofile_insert_field' ) ) {
        return;
    }

    // ─── FIELD GROUP ────────────────────────────────────────────
    // Use the default "Base" group (group_id = 1) so fields show on signup.
    // BuddyPress always creates group 1 ("Base") by default.
    $group_id = 1;

    // Optionally create a second group for player-specific info
    $player_group_id = xprofile_insert_field_group( array(
        'name'        => 'Player Information',
        'description' => 'Football career details',
    ) );

    if ( ! $player_group_id ) {
        // If group already exists, find it
        global $wpdb;
        $bp_prefix = bp_core_get_table_prefix();
        $player_group_id = $wpdb->get_var(
            $wpdb->prepare(
                "SELECT id FROM {$bp_prefix}bp_xprofile_groups WHERE name = %s",
                'Player Information'
            )
        );
    }

    // If we still can't get the player group, fall back to base group
    if ( ! $player_group_id ) {
        $player_group_id = $group_id;
    }

    // ─── DEFINE FIELDS ──────────────────────────────────────────
    // Fields in the "Base" group (personal/contact info)
    $base_fields = array(
        array(
            'name'          => 'Full Name',
            'description'   => 'Your full name',
            'type'          => 'textbox',
            'is_required'   => true,
            'field_order'   => 1,
            'signup'        => true,
        ),
        array(
            'name'          => 'Phone Number',
            'description'   => 'Your phone number',
            'type'          => 'textbox',
            'is_required'   => true,
            'field_order'   => 2,
            'signup'        => true,
        ),
        array(
            'name'          => 'Address',
            'description'   => 'Your mailing address',
            'type'          => 'textarea',
            'is_required'   => false,
            'field_order'   => 3,
            'signup'        => true,
        ),
        array(
            'name'          => 'Work Company',
            'description'   => 'Current employer or company name',
            'type'          => 'textbox',
            'is_required'   => false,
            'field_order'   => 4,
            'signup'        => true,
        ),
        array(
            'name'          => 'Work Title',
            'description'   => 'Your job title',
            'type'          => 'textbox',
            'is_required'   => false,
            'field_order'   => 5,
            'signup'        => true,
        ),
    );

    // Fields in the "Player Information" group
    $player_fields = array(
        array(
            'name'          => 'Years at Michigan State',
            'description'   => 'e.g. 2010-2014',
            'type'          => 'textbox',
            'is_required'   => true,
            'field_order'   => 1,
            'signup'        => true,
        ),
        array(
            'name'          => 'Position Played',
            'description'   => 'Select your primary position',
            'type'          => 'selectbox',
            'is_required'   => true,
            'field_order'   => 2,
            'signup'        => true,
            'options'       => array(
                'Quarterback (QB)',
                'Running Back (RB)',
                'Wide Receiver (WR)',
                'Tight End (TE)',
                'Offensive Line (OL)',
                'Defensive Line (DL)',
                'Linebacker (LB)',
                'Cornerback (CB)',
                'Safety (S)',
                'Kicker (K)',
                'Punter (P)',
                'Long Snapper (LS)',
                'Kick Returner (KR)',
                'Coach / Staff',
                'Other',
            ),
        ),
        array(
            'name'          => 'Jersey Number',
            'description'   => 'Your jersey number at MSU',
            'type'          => 'number',
            'is_required'   => false,
            'field_order'   => 3,
            'signup'        => true,
        ),
    );

    // ─── CREATE BASE GROUP FIELDS ───────────────────────────────
    foreach ( $base_fields as $field_data ) {
        msufpa_create_single_field( $field_data, $group_id );
    }

    // ─── CREATE PLAYER GROUP FIELDS ─────────────────────────────
    foreach ( $player_fields as $field_data ) {
        msufpa_create_single_field( $field_data, $player_group_id );
    }

    // ─── ENABLE AVATAR UPLOADS (Profile Photo) ─────────────────
    // Make sure BuddyPress avatar uploads are enabled
    bp_update_option( 'bp-disable-avatar-uploads', 0 );

    // Store a flag so we know fields were created
    update_option( 'msufpa_fields_created', true );
}

/**
 * Create a single XProfile field if it doesn't already exist.
 */
function msufpa_create_single_field( $field_data, $group_id ) {

    // Check if a field with this name already exists to avoid duplicates
    global $wpdb;
    $bp_prefix = bp_core_get_table_prefix();
    $existing = $wpdb->get_var(
        $wpdb->prepare(
            "SELECT id FROM {$bp_prefix}bp_xprofile_fields WHERE name = %s AND group_id = %d",
            $field_data['name'],
            $group_id
        )
    );

    if ( $existing ) {
        // Field already exists — just make sure signup visibility is set
        bp_xprofile_update_field_meta( $existing, 'signup_position', $field_data['field_order'] );
        return;
    }

    $args = array(
        'field_group_id' => $group_id,
        'name'           => $field_data['name'],
        'description'    => $field_data['description'],
        'type'           => $field_data['type'],
        'is_required'    => $field_data['is_required'] ? 1 : 0,
        'field_order'    => $field_data['field_order'],
        'can_delete'     => true,
    );

    // For BuddyPress 11.x, the signup position meta controls
    // whether the field appears on the registration page
    $field_id = xprofile_insert_field( $args );

    if ( $field_id && ! is_wp_error( $field_id ) ) {

        // Mark this field to show on signup
        if ( ! empty( $field_data['signup'] ) ) {
            bp_xprofile_update_field_meta( $field_id, 'signup_position', $field_data['field_order'] );
        }

        // Set default visibility to "public"
        bp_xprofile_update_field_meta( $field_id, 'default_visibility', 'public' );
        bp_xprofile_update_field_meta( $field_id, 'allow_custom_visibility', 'allowed' );

        // If this is a selectbox/dropdown, add the options
        if ( ! empty( $field_data['options'] ) && is_array( $field_data['options'] ) ) {
            $option_order = 1;
            foreach ( $field_data['options'] as $option ) {
                xprofile_insert_field( array(
                    'field_group_id' => $group_id,
                    'parent_id'      => $field_id,
                    'type'           => 'option',
                    'name'           => $option,
                    'field_order'    => $option_order,
                    'is_default_option' => ( $option_order === 1 ) ? true : false,
                ) );
                $option_order++;
            }
        }
    }
}

// ─── ADMIN NOTICE ───────────────────────────────────────────────
// Show a success notice in the admin panel after fields are created
add_action( 'admin_notices', function() {
    if ( get_option( 'msufpa_fields_created' ) && ! get_option( 'msufpa_fields_notice_dismissed' ) ) {
        echo '<div class="notice notice-success is-dismissible">';
        echo '<p><strong>✅ MSUFPA Registration Fields Created!</strong></p>';
        echo '<p>The following fields have been added to your BuddyPress registration form:</p>';
        echo '<ul style="list-style: disc; padding-left: 20px;">';
        echo '<li>Full Name (required)</li>';
        echo '<li>Phone Number (required)</li>';
        echo '<li>Address</li>';
        echo '<li>Work Company</li>';
        echo '<li>Work Title</li>';
        echo '<li>Years at Michigan State (required)</li>';
        echo '<li>Position Played — dropdown (required)</li>';
        echo '<li>Jersey Number</li>';
        echo '<li>Profile Photo (avatar upload enabled)</li>';
        echo '</ul>';
        echo '<p>You can manage these fields at <a href="' . admin_url( 'users.php?page=bp-profile-setup' ) . '">Users → Profile Fields</a>.</p>';
        echo '<p><em>You can safely deactivate and delete this plugin — the fields will remain.</em></p>';
        echo '</div>';
        update_option( 'msufpa_fields_notice_dismissed', true );
    }
});

// ─── CLEANUP ON DEACTIVATION ────────────────────────────────────
// Note: We do NOT delete the fields on deactivation — they should persist.
// Only clean up plugin-specific options.
register_deactivation_hook( __FILE__, function() {
    delete_option( 'msufpa_fields_pending' );
    delete_option( 'msufpa_fields_notice_dismissed' );
    // Keep 'msufpa_fields_created' so we know fields exist
});
